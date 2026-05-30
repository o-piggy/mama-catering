$content = Get-Content "src\components\Menu.jsx" -Raw
$urls = [regex]::Matches($content, "https://images.unsplash.com[^']*") | ForEach-Object { $_.Value } | Select-Object -Unique

$i = 1
foreach ($url in $urls) {
    $filename = "menu_img_${i}.jpg"
    Write-Host "Downloading $url to $filename"
    Invoke-WebRequest -Uri $url -OutFile "public\images\$filename"
    $content = $content.Replace($url, "/images/$filename")
    $i++
}
[IO.File]::WriteAllText("src\components\Menu.jsx", $content)
Write-Host "Done"
