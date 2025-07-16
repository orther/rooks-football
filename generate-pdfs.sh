#!/bin/bash

# U8 Flag Football Coaching Guide - PDF Generation Script
# This script creates PDF files with proper orientation from the HTML files

echo "🏈 U8 Flag Football Coaching Guide - PDF Generation"
echo "=================================================="

# Check if Chrome/Chromium is available
if command -v google-chrome &> /dev/null; then
    CHROME_CMD="google-chrome"
elif command -v chromium &> /dev/null; then
    CHROME_CMD="chromium"
elif command -v "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" &> /dev/null; then
    CHROME_CMD="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
else
    echo "❌ Chrome or Chromium not found. Please install Chrome to generate PDFs."
    echo "   Alternative: Open the HTML files in your browser and use Print > Save as PDF"
    exit 1
fi

# Create output directory
mkdir -p pdfs

echo "📄 Generating Portrait Pages (Pages 1-2, 15-17)..."
"$CHROME_CMD" --headless --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="pdfs/u8-coaching-guide-portrait.pdf" \
    --print-to-pdf-no-header \
    --virtual-time-budget=10000 \
    "file://$(pwd)/portrait-pages.html"

echo "📄 Generating Landscape Pages (Pages 3-14)..."
"$CHROME_CMD" --headless --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="pdfs/u8-coaching-guide-landscape.pdf" \
    --print-to-pdf-no-header \
    --virtual-time-budget=10000 \
    "file://$(pwd)/landscape-pages.html"

echo "✅ PDF generation complete!"
echo ""
echo "📁 Generated files:"
echo "   - pdfs/u8-coaching-guide-portrait.pdf (Pages 1-2, 15-17)"
echo "   - pdfs/u8-coaching-guide-landscape.pdf (Pages 3-14)"
echo ""
echo "🖨️  Printing Instructions:"
echo "   - Portrait PDF: Print in Portrait orientation (8.5\" x 11\")"
echo "   - Landscape PDF: Print in Landscape orientation (11\" x 8.5\")"
echo ""
echo "💡 Alternative Method:"
echo "   1. Open portrait-pages.html in Chrome"
echo "   2. Print > More Settings > Layout: Portrait"
echo "   3. Save as PDF"
echo "   4. Open landscape-pages.html in Chrome"
echo "   5. Print > More Settings > Layout: Landscape"
echo "   6. Save as PDF"
echo ""
echo "📋 For best results:"
echo "   - Use Chrome or Chromium browser"
echo "   - Print on 8.5\" x 11\" paper"
echo "   - Consider cardstock for durability"
echo "   - Laminate pages 5-6 (playbook) for field use"