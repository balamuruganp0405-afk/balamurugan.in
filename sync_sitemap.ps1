<#
.SYNOPSIS
    Synchronizes the sitemap index (sitemap.xml), 4 child XML sitemaps
    (page-sitemap.xml, service-sitemap.xml, category-sitemap.xml, blog-sitemap.xml),
    and HTML sitemaps (sitemap.html, html-sitemap.html).
#>

$repoRoot = $PSScriptRoot
if (-not $repoRoot) { $repoRoot = "E:\Baala\Balamurugan" }
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$today = (Get-Date).ToString("yyyy-MM-dd")

$sitemapIndexPath = Join-Path $repoRoot "sitemap.xml"
$childFiles = @{
    page     = Join-Path $repoRoot "page-sitemap.xml"
    service  = Join-Path $repoRoot "service-sitemap.xml"
    category = Join-Path $repoRoot "category-sitemap.xml"
    blog     = Join-Path $repoRoot "blog-sitemap.xml"
}
$sitemapHtmlPath = Join-Path $repoRoot "sitemap.html"
$htmlSitemapPath = Join-Path $repoRoot "html-sitemap.html"

$exclude = @(
    '404.html', 'admin.html', 'bala-admin.html', 'fff.html',
    'google5e19f42fae31a89a.html', 'google8d32901e60c424f0.html',
    'html-sitemap.html', 'menu.html', 'thank-you.html', 'index.html'
)

$corePages = @('about.html', 'contact.html', 'reviews.html', 'blog.html', 'sitemap.html')
$servicePages = @(
    'services.html', 'free-seo-audit.html', 'seo-freelancer-chennai.html', 'seo-services.html',
    'local-seo-services-chennai.html', 'technical-seo-audit-service.html',
    'hire-freelance-seo-consultant.html', 'ecommerce-seo-services.html',
    'white-label-seo-services.html', 'aeo-geo-services.html',
    'google-ads-services.html', 'meta-ads-services.html', 'web-design-services.html'
)

function Get-ArticleImageXmlLines {
    param([string]$FileName, [string]$HtmlText, [string]$RootPath)

    $slice = $HtmlText
    $asideIdx = $slice.IndexOf('<aside')
    if ($asideIdx -gt 0) { $slice = $slice.Substring(0, $asideIdx) }

    if ($FileName -notin @('index.html', 'about.html', 'seo-freelancer-chennai.html', 'blog.html')) {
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
    $imgTags = [regex]::Matches($slice, '<img[^>]+>')
    foreach ($m in $imgTags) {
        $tag = $m.Value
        $src = if ($tag -match 'src="([^"]+)"') { $Matches[1].Trim() } else { "" }
        if ([string]::IsNullOrEmpty($src) -or $src -match '^(https?:|data:)') { continue }
        if ($src -eq 'Balamurugan.P.png' -and $FileName -notin @('index.html', 'about.html', 'seo-freelancer-chennai.html')) { continue }
        if ($src -match '^portfolio') { continue }
        if (-not (Test-Path (Join-Path $RootPath ($src -replace '/', '\')))) { continue }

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

# Read current child sitemaps and track known URLs
$childContents = @{}
$knownLocs = New-Object 'System.Collections.Generic.HashSet[string]'
foreach ($k in $childFiles.Keys) {
    $p = $childFiles[$k]
    if (-not (Test-Path $p)) {
        Write-Error "Missing child sitemap: $p"
        exit 1
    }
    $txt = [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8)
    $childContents[$k] = $txt
    foreach ($lm in [regex]::Matches($txt, '<loc>([^<]+)</loc>')) {
        $null = $knownLocs.Add($lm.Groups[1].Value.Trim())
    }
}

$allHtmlFiles = Get-ChildItem -Path $repoRoot -Filter "*.html" -File | Select-Object -ExpandProperty Name
$added = @{ page = @(); service = @(); category = @(); blog = @() }
$totalAdded = 0

foreach ($file in $allHtmlFiles) {
    if ($exclude -contains $file) { continue }
    if ($file -match '^google[0-9a-f]{10,}\.html$') { continue }
    if ($file -match '^(?:temp|test).*\.html$') { continue }

    $filePath = Join-Path $repoRoot $file
    $fText = [IO.File]::ReadAllText($filePath, [Text.Encoding]::UTF8)
    if ($fText -match '<meta[^>]+name=["'']robots["''][^>]*noindex') { continue }

    $urlLoc = "https://balamurugan.in/$file"
    if ($knownLocs.Contains($urlLoc)) { continue }

    $bucket = if ($file -in $corePages) { 'page' }
              elseif ($file -in $servicePages) { 'service' }
              elseif ($file -match '^category-.*\.html$') { 'category' }
              else { 'blog' }

    $priority = switch ($bucket) { 'service' { '0.9' } 'category' { '0.8' } 'page' { '0.7' } default { '0.8' } }
    $changefreq = switch ($bucket) { 'category' { 'weekly' } default { 'monthly' } }

    $imgBlock = Get-ArticleImageXmlLines -FileName $file -HtmlText $fText -RootPath $repoRoot
    $entryLines = @(
        "  <url>",
        "    <loc>$urlLoc</loc>",
        "    <lastmod>$today</lastmod>",
        "    <changefreq>$changefreq</changefreq>",
        "    <priority>$priority</priority>"
    )
    if (-not [string]::IsNullOrWhiteSpace($imgBlock)) { $entryLines += $imgBlock }
    $entryLines += "  </url>"

    $added[$bucket] += ($entryLines -join "`r`n")
    $null = $knownLocs.Add($urlLoc)
    $totalAdded++
    Write-Output "Auto-detected new page for $bucket-sitemap.xml: $file"
}

$indexUpdated = $false
$idxTxt = [IO.File]::ReadAllText($sitemapIndexPath, [Text.Encoding]::UTF8)
foreach ($k in @('page', 'service', 'category', 'blog')) {
    if ($added[$k].Count -gt 0) {
        $txt = $childContents[$k]
        $pos = $txt.LastIndexOf('</urlset>')
        if ($pos -gt 0) {
            $txt = $txt.Substring(0, $pos) + ($added[$k] -join "`r`n") + "`r`n</urlset>`r`n"
            [IO.File]::WriteAllText($childFiles[$k], $txt, $utf8NoBom)
            $idxTxt = [regex]::Replace($idxTxt, "(?s)(<loc>https://balamurugan\.in/$k-sitemap\.xml</loc>\s*<lastmod>)[0-9-]+(</lastmod>)", "`${1}$today`${2}")
            $indexUpdated = $true
        }
    }
}

if ($indexUpdated) {
    [IO.File]::WriteAllText($sitemapIndexPath, $idxTxt, $utf8NoBom)
    Write-Output "Updated sitemap index and child sitemaps with $totalAdded new page(s)."
} else {
    Write-Output "sitemap.xml is up-to-date. No new pages needed."
}

# Sync HTML sitemaps (sitemap.html & html-sitemap.html)
foreach ($sp in @($sitemapHtmlPath, $htmlSitemapPath)) {
    if (-not (Test-Path $sp)) { continue }
    $sContent = [IO.File]::ReadAllText($sp, [Text.Encoding]::UTF8)
    $mainSlice = $sContent -replace '(?s)^.*?<main[^>]*>', '' -replace '(?s)</main>.*$', ''
    $modified = $false

    foreach ($file in $allHtmlFiles) {
        if ($exclude -contains $file -and $file -ne 'index.html') { continue }
        if ($file -match '^google[0-9a-f]{10,}\.html$') { continue }
        if ($file -match '^(?:temp|test).*\.html$') { continue }

        $filePath = Join-Path $repoRoot $file
        $fText = [IO.File]::ReadAllText($filePath, [Text.Encoding]::UTF8)
        if ($fText -match '<meta[^>]+name=["'']robots["''][^>]*noindex') { continue }

        if ($mainSlice -notmatch [regex]::Escape("href=""$file""") -and -not ($file -eq 'index.html' -and $mainSlice -match 'href="/"')) {
            $title = $file
            if ($fText -match '<title>(.*?)(?:\|.*)?</title>') { $title = $Matches[1].Trim() }
            elseif ($fText -match '<h1>(.*?)</h1>') { $title = ($Matches[1].Trim() -replace '<[^>]+>', '') }

            $sectionHeading = if ($file -in $servicePages) { 'Services' }
                              elseif ($file -match '^category-.*\.html$') { 'Blog Categories' }
                              elseif ($file -in $corePages -or $file -eq 'index.html') { 'Main Pages' }
                              else { 'Blog Articles & Guides' }

            $newLi = "            <li><a href=""$file"">$title</a></li>`r`n"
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
        [IO.File]::WriteAllText($sp, $sContent, $utf8NoBom)
    }
}
