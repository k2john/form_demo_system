$path = "src/app/components/student-system/student-system.component.html"
$content = Get-Content -Raw -LiteralPath $path

$pattern = '<div\s+\*ngIf="success"\s+class="alert\s+alert--success">.*?Student added successfully!<\/div>'
$replacement = '<div *ngIf="success" class="alert alert--success">✅ Student added successfully!</div>'

$updated = [regex]::Replace($content, $pattern, $replacement, [System.Text.RegularExpressions.RegexOptions]::Singleline)

if ($updated -ne $content) {
  Set-Content -LiteralPath $path -Value $updated -NoNewline
  Write-Output "Updated success alert."
} else {
  Write-Output "No changes needed."
}

