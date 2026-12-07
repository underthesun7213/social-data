# Fill the table of contents of a .docx through Word and style it like the Phase 1-3 report
# (Times New Roman 12 pt; level 1 bold, level 2 indented 18 pt). Called by make_report.py.
param([Parameter(Mandatory = $true)][string]$Path)
$w = New-Object -ComObject Word.Application
$w.Visible = $false
try {
    $d = $w.Documents.Open($Path)
    foreach ($lvl in 1, 2) {
        $s = $d.Styles.Item(-19 - $lvl)   # wdStyleTOC1 = -20, wdStyleTOC2 = -21
        $s.Font.Name = "Times New Roman"
        $s.Font.Size = 12
        $s.Font.Bold = [int]($lvl -eq 1)
        $s.ParagraphFormat.LeftIndent = 18 * ($lvl - 1)
        $s.ParagraphFormat.SpaceAfter = 0
        $s.ParagraphFormat.SpaceBefore = 0
        $s.ParagraphFormat.LineSpacingRule = 5   # wdLineSpaceMultiple
        $s.ParagraphFormat.LineSpacing = 12 * 1.15
    }
    $d.TablesOfContents.Item(1).Update()
    $d.Save()
    $d.Close()
} finally {
    $w.Quit()
}
