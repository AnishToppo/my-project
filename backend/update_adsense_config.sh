#!/bin/bash

echo "🎯 AdSense Configuration Updater"
echo "================================"
echo ""

# Get Publisher ID
read -p "Enter your AdSense Publisher ID (ca-pub-XXXXXXXXXX): " PUBLISHER_ID

# Get Ad Unit IDs
echo ""
echo "Enter your Ad Unit IDs:"
read -p "Header Ad Unit ID: " HEADER_ID
read -p "Sidebar Ad Unit ID: " SIDEBAR_ID
read -p "Content Top Ad Unit ID: " CONTENT_TOP_ID
read -p "Content Middle Ad Unit ID: " CONTENT_MIDDLE_ID
read -p "Content Bottom Ad Unit ID: " CONTENT_BOTTOM_ID
read -p "Footer Ad Unit ID: " FOOTER_ID

echo ""
echo "Updating configuration file..."

# Update the config file
sed -i '' "s/ca-pub-YOUR_PUBLISHER_ID_HERE/$PUBLISHER_ID/g" client/src/components/ads/AdSenseConfig.js
sed -i '' "s/YOUR_HEADER_AD_SLOT_ID/$HEADER_ID/g" client/src/components/ads/AdSenseConfig.js
sed -i '' "s/YOUR_SIDEBAR_AD_SLOT_ID/$SIDEBAR_ID/g" client/src/components/ads/AdSenseConfig.js
sed -i '' "s/YOUR_CONTENT_TOP_AD_SLOT_ID/$CONTENT_TOP_ID/g" client/src/components/ads/AdSenseConfig.js
sed -i '' "s/YOUR_CONTENT_MIDDLE_AD_SLOT_ID/$CONTENT_MIDDLE_ID/g" client/src/components/ads/AdSenseConfig.js
sed -i '' "s/YOUR_CONTENT_BOTTOM_AD_SLOT_ID/$CONTENT_BOTTOM_ID/g" client/src/components/ads/AdSenseConfig.js
sed -i '' "s/YOUR_FOOTER_AD_SLOT_ID/$FOOTER_ID/g" client/src/components/ads/AdSenseConfig.js

echo "✅ Configuration updated successfully!"
echo ""
echo "Your ads are now configured with:"
echo "Publisher ID: $PUBLISHER_ID"
echo "Header Ad: $HEADER_ID"
echo "Sidebar Ad: $SIDEBAR_ID"
echo "Content Ads: $CONTENT_TOP_ID, $CONTENT_MIDDLE_ID, $CONTENT_BOTTOM_ID"
echo "Footer Ad: $FOOTER_ID"
echo ""
echo "Restart your application to see the changes!"
