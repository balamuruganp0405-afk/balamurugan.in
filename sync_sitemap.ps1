<#
.SYNOPSIS
    Automatically synchronizes sitemap.xml (with image extensions) and HTML sitemaps.
.DESCRIPTION
    Scans E:\Baala\Balamurugan for public HTML pages, preserves existing metadata
    and image entries, and appends newly created pages with Google Image Sitemap
    entries to sitemap.xml, sitemap.html, and html-sitemap.html.
#>

$repoRoot = $PSScriptRoot
if (-not $repoRoot) { $repoRoot = "E:\Baala\Balamurugan" }

$sitemapXmlPath = Join-Path $repoRoot "sitemap.xml"
$sitemapHtmlPath = Join-Path $repoRoot "sitemap.html"
$htmlSitemapPath = Join-Path $repoRoot "html-sitemap.html"

if (-not (Test-Path $sitemapXmlPath)) {
    Write-Error "sitemap.xml not found at $sitemapXmlPath"
    exit 1
}

$today = (Get-Date).ToString("yyyy-MM-dd")
$xmlContent = [System.IO.File]::ReadAllText($sitemapXmlPath, [System.Text.Encoding]::UTF8)

# Ensure Google Image Sitemap namespace is present
if ($xmlContent -notmatch 'xmlns:image=') {
    $xmlContent = $xmlContent -replace '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0\.9">', "<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`"`r`n        xmlns:image=`"http://www.google.com/schemas/sitemap-image/1.1`">"
}

# Excluded non-public / disallowed / noindex / duplicate / verification / 301-redirect files
$exclude = @(
    '404.html',
    'admin.html',
    'bala-admin.html',
    'fff.html',
    'google5e19f42fae31a89a.html',
    'google8d32901e60c424f0.html',
    'html-sitemap.html',
    'menu.html',
    'sitemap.html',
    'thank-you.html',
    'index.html'          # Handled as root /
)

function Get-ArticleImageXmlLines {
    param([string]$FileName, [string]$HtmlText, [string]$RootPath)

    $slice = $HtmlText
    $asideIdx = $slice.IndexOf('<aside')
    if ($asideIdx -gt 0) { $slice = $slice.Substring(0, $asideIdx) }

    if ($FileName -notin @('index.html', 'about.html', 'seo-freelancer-chennai.html', 'menu.html', 'blog.html')) {
        $relIdx = $slice.IndexOf('class="related-guides-box"')
        $authIdx = $slice.IndexOf('class="author-box"')
        $cutCandidates = @($relIdx, $authIdx) | Where-Object { $_ -gt 0 }
        if ($cutCandidates.Count -gt 0) {
            $cutIdx = ($cutCandidates | Measure-Object -Minimum).Minimum
            $slice = $slice.Substring(0, $cutIdx)
        }
    }

    $seen = New-Object 'System.Collections.Generic.HashSet[string]'
    $imgLines = New-Object System.Text.StringBuilder
    $matches = [regex]::Matches($slice, '<img[^>]+>')
    foreach ($m in $matches) {
        $tag = $m.Value
        $src = if ($tag -match 'src="([^"]+)"') { $matches[1].Trim() } else { "" }
        if ([string]::IsNullOrEmpty($src) -or $src -match '^(https?:|data:)') { continue }
        if ($src -eq 'Balamurugan.P.png' -and $FileName -notin @('index.html', 'about.html', 'seo-freelancer-chennai.html')) {
            continue
        }
        if ($src -match '^portfolio') { continue }
        $localPath = Join-Path $RootPath ($src -replace '/', '\')
        if (-not (Test-Path $localPath)) { continue }

        $encodedPath = ($src.Split('/') | ForEach-Object { [System.Uri]::EscapeDataString($_) }) -join '/'
        $fullImgUrl = [System.Security.SecurityElement]::Escape("https://balamurugan.in/$encodedPath")
        if ($seen.Add($fullImgUrl)) {
            [void]$imgLines.AppendLine("    <image:image>")
            [void]$imgLines.AppendLine("      <image:loc>$fullImgUrl</image:loc>")
            [void]$imgLines.AppendLine("    </image:image>")
        }
    }
    return $imgLines.ToString().TrimEnd()
}

$allHtmlFiles = Get-ChildItem -Path $repoRoot -Filter "*.html" | Select-Object -ExpandProperty Name
$addedToXml = 0
$newXmlEntries = @()

foreach ($file in $allHtmlFiles) {
    if ($exclude -contains $file) { continue }
    if ($file -match '^google[0-9a-f]{10,}\.html$') { continue }
    if ($file -match '^(?:temp|test).*\.html$') { continue }

    $filePath = Join-Path $repoRoot $file
    $fText = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
    if ($fText -match '<meta[^>]+name=["'']robots["''][^>]*noindex') { continue }

    $urlLoc = "https://balamurugan.in/$file"
    if ($xmlContent -notmatch [regex]::Escape($urlLoc)) {
        $priority = "0.8"
        $changefreq = "monthly"

        if ($file -match 'services\.html') {
            $priority = "0.8"
            $changefreq = "monthly"
        } elseif ($file -match 'about\.html|contact\.html|reviews\.html|menu\.html') {
            $priority = "0.7"
            $changefreq = "monthly"
        } elseif ($file -match 'blog\.html') {
            $priority = "0.9"
            $changefreq = "daily"
        } elseif ($file -match 'sitemap\.html') {
            $priority = "0.8"
            $changefreq = "weekly"
        }

        $imgBlock = Get-ArticleImageXmlLines -FileName $file -HtmlText $fText -RootPath $repoRoot
        $entryLines = @(
            "  <url>",
            "    <loc>$urlLoc</loc>",
            "    <lastmod>$today</lastmod>",
            "    <changefreq>$changefreq</changefreq>",
            "    <priority>$priority</priority>"
        )
        if (-not [string]::IsNullOrWhiteSpace($imgBlock)) {
            $entryLines += $imgBlock
        }
        $entryLines += "  </url>"

        $newXmlEntries += ($entryLines -join "`r`n")
        $addedToXml++
        Write-Output "Auto-detected new page for sitemap.xml: $file"
    }
}

if ($addedToXml -gt 0) {
    $target = '</urlset>'
    $idx = $xmlContent.LastIndexOf($target)
    if ($idx -gt 0) {
        $xmlContent = $xmlContent.Substring(0, $idx) + ($newXmlEntries -join "`r`n") + "`r`n" + $target + "`r`n"
        $utf8NoBom = New-Object System.Text.UTF8Encoding $false
        [System.IO.File]::WriteAllText($sitemapXmlPath, $xmlContent, $utf8NoBom)
        Write-Output "sitemap.xml successfully updated with $addedToXml new page(s)."
    }
} else {
    Write-Output "sitemap.xml is up-to-date. No new pages needed."
}

# Sync HTML sitemaps so every public canonical URL appears in both XML and HTML sitemaps
$coreAndServicePages = @(
    'index.html', 'about.html', 'services.html', 'blog.html',
    'contact.html', 'reviews.html', 'menu.html',
    'sitemap.html',
    'free-seo-audit.html', 'hire-freelance-seo-consultant.html', 'local-seo-services-chennai.html', 'technical-seo-audit-service.html', 'white-label-seo-services.html', 'ecommerce-seo-services.html', 'aeo-geo-services.html', 'seo-services.html', 'seo-freelancer-chennai.html',
    'google-ads-services.html', 'meta-ads-services.html', 'web-design-services.html'
)
$htmlSitemaps = @($sitemapHtmlPath, $htmlSitemapPath)
foreach ($sp in $htmlSitemaps) {
    if (Test-Path $sp) {
        $sContent = [System.IO.File]::ReadAllText($sp, [System.Text.Encoding]::UTF8)
        $mainSlice = $sContent -replace '(?s)^.*?<main[^>]*>', '' -replace '(?s)</main>.*$', ''
        $modified = $false

        foreach ($file in $allHtmlFiles) {
            if ($exclude -contains $file -and $file -ne 'index.html') { continue }
            if ($file -match '^google[0-9a-f]{10,}\.html$') { continue }
            if ($file -match '^(?:temp|test).*\.html$') { continue }

            $filePath = Join-Path $repoRoot $file
            $fText = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
            if ($fText -match '<meta[^>]+name=["'']robots["''][^>]*noindex') { continue }

            if ($mainSlice -notmatch [regex]::Escape("href=""$file""") -and -not ($file -eq "index.html" -and $mainSlice -match 'href="/"')) {
                $title = $file
                if ($fText -match '<title>(.*?)(?:\|.*)?</title>') {
                    $title = $matches[1].Trim()
                } elseif ($fText -match '<h1>(.*?)</h1>') {
                    $title = $matches[1].Trim() -replace '<[^>]+>', ''
                }

                $newLi = "            <li><a href=""$file"">$title</a></li>`r`n"
                $sectionHeading = if ($file -in @('free-seo-audit.html','hire-freelance-seo-consultant.html','local-seo-services-chennai.html','technical-seo-audit-service.html','white-label-seo-services.html','ecommerce-seo-services.html','aeo-geo-services.html','seo-services.html','seo-freelancer-chennai.html','google-ads-services.html','meta-ads-services.html','web-design-services.html')) {
                    'Services'
                } elseif ($file -in $coreAndServicePages) {
                    'Main Pages'
                } else {
                    'Blog Articles & Guides'
                }
                $listStartPattern = "(?s)(<h2[^>]*>$([regex]::Escape($sectionHeading))</h2>\s*<ul[^>]*>\r?\n)"
                if ($sContent -match $listStartPattern) {
                    $sContent = [regex]::Replace($sContent, $listStartPattern, ('${1}' + $newLi), 1)
                    $mainSlice = $sContent -replace '(?s)^.*?<main[^>]*>', '' -replace '(?s)</main>.*$', ''
                    $modified = $true
                    Write-Output "Added $file to $(Split-Path $sp -Leaf) ($sectionHeading)"
                }
            }
        }

        if ($modified) {
            $utf8NoBom = New-Object System.Text.UTF8Encoding $false
            [System.IO.File]::WriteAllText($sp, $sContent, $utf8NoBom)
        }
    }
}
