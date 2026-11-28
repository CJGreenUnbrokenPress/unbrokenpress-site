// Build_Unbroken_Kintsugi_Loop.jsx
// Run in Adobe After Effects: File -> Scripts -> Run Script File...
(function buildUnbrokenKintsugiComp() {
  app.beginUndoGroup("Build Unbroken Press Kintsugi Banner Loop");

  var compW = 2560; // Full-width ultra-wide cinematic banner (32:9 / ~3.55:1)
  var compH = 720;
  var fps = 24;
  var duration = 12.0; // Slow, meditative 12-second seamless loop

  var comp = app.project.items.addComp(
    "UnbrokenPress_Kintsugi_WebLoop_2560x720",
    compW,
    compH,
    1.0,
    duration,
    fps
  );

  // 1. Deep Obsidian Graphic-Novel Paper Background (#09090B)
  var bgLayer = comp.layers.addSolid(
    [9 / 255, 9 / 255, 11 / 255],
    "01_Obsidian_Ink_Background",
    compW,
    compH,
    1.0,
    duration
  );
  bgLayer.locked = true;

  // 2. Placeholder Guide Layer for the 4 Firefly Clips (Drop MP4 clips below Adjustment Layer)
  var footageGuide = comp.layers.addNull(duration);
  footageGuide.name = "--- DROP 4 FIREFLY CLIPS BELOW THIS LINE (3s EACH, 12f CROSS-DISSOLVE) ---";
  footageGuide.guideLayer = true;

  // 3. B&W Graphic Novel High-Contrast Ink Adjustment Layer (Applies to Acts I & II)
  var bwInkAdj = comp.layers.addSolid([1, 1, 1], "02_GraphicNovel_BW_Ink_Look", compW, compH, 1.0, duration);
  bwInkAdj.adjustmentLayer = true;
  var tintFx = bwInkAdj.Effects.addProperty("ADBE Tint");
  tintFx.property("Amount to Tint").setValueAtTime(0, 100);
  tintFx.property("Amount to Tint").setValueAtTime(5.5, 100);
  tintFx.property("Amount to Tint").setValueAtTime(7.0, 0); // Releases tint so Kintsugi Gold shines in Acts III-IV
  tintFx.property("Amount to Tint").setValueAtTime(11.2, 0);
  tintFx.property("Amount to Tint").setValueAtTime(12.0, 100); // Seamless loop return

  var contrastFx = bwInkAdj.Effects.addProperty("ADBE Brightness & Contrast 2");
  contrastFx.property("Contrast").setValue(45);

  // 4. Molten Kintsugi Gold Glow Overlay Layer (Peaks during Acts III & IV: 6.0s - 11.5s)
  var goldGlow = comp.layers.addSolid(
    [245 / 255, 158 / 255, 11 / 255],
    "03_Kintsugi_24k_Gold_Atmosphere",
    compW,
    compH,
    1.0,
    duration
  );
  goldGlow.blendingMode = BlendingMode.ADD;
  var goldOpacity = goldGlow.property("ADBE Transform Group").property("ADBE Opacity");
  goldOpacity.setValueAtTime(0.0, 0);
  goldOpacity.setValueAtTime(5.8, 0);
  goldOpacity.setValueAtTime(8.5, 14); // Subtle warm 24k ambient glow
  goldOpacity.setValueAtTime(10.8, 10);
  goldOpacity.setValueAtTime(12.0, 0);

  // 5. Subtle Lower-Right Graphic Novel Caption Reveal (7.0s - 11.5s)
  var creedText = comp.layers.addText("UNBROKEN DOESN'T MEAN NEVER BROKEN — IT MEANS REPAIRED WITH GOLD.");
  creedText.name = "04_Kintsugi_Creed_Caption";
  var textProp = creedText.property("Source Text");
  var textDoc = textProp.value;
  textDoc.fontSize = 26;
  textDoc.fillColor = [245 / 255, 195 / 255, 85 / 255];
  textDoc.tracking = 120;
  textDoc.justification = ParagraphJustification.CENTER_JUSTIFY;
  textProp.setValue(textDoc);
  creedText.property("Position").setValue([compW / 2, compH - 58]);

  var txtOpacity = creedText.property("ADBE Transform Group").property("ADBE Opacity");
  txtOpacity.setValueAtTime(0.0, 0);
  txtOpacity.setValueAtTime(6.5, 0);
  txtOpacity.setValueAtTime(7.8, 88);
  txtOpacity.setValueAtTime(10.8, 88);
  txtOpacity.setValueAtTime(11.8, 0);

  // 6. Add 4 Storyboard Markers onto the Composition Timeline
  var markers = [
    { t: 0.0, label: "ACT I: Falling Bowl & Shatter (B&W Ink)" },
    { t: 3.0, label: "ACT II: Honest Hands Gather & Fit Shards" },
    { t: 6.0, label: "ACT III: 24k Kintsugi Gold Fills the Seams" },
    { t: 9.0, label: "ACT IV: Whole Bowl Shines Gold -> Dissolve to Loop" }
  ];
  for (var i = 0; i < markers.length; i++) {
    var m = new MarkerValue(markers[i].label);
    comp.markerProperty.setValueAtTime(markers[i].t, m);
  }

  comp.openInViewer();
  app.endUndoGroup();
  alert("Unbroken Press Kintsugi Loop Comp (2560x720, 12s) Ready! Export as H.264 MP4 (<4MB) named 'kintsugi-loop.mp4'.");
})();
