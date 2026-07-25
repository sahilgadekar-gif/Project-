import React, { useState } from 'react';
import { Cpu, Terminal, Compass, Layers, Folder } from 'lucide-react';

function DeveloperPlaybook() {
  const [playbookTab, setPlaybookTab] = useState('kotlin'); // kotlin, python

  const kotlinCode = `// MainActivity.kt - Kotlin Android Jetpack Compose
package com.vasundhara.ecosystem

import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import com.vasundhara.ecosystem.ui.screens.DashboardScreen
import com.vasundhara.ecosystem.ui.screens.MapScreen
import com.vasundhara.ecosystem.utils.PdfGenerator

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            var selectedTab by remember { mutableStateOf(0) }
            val context = LocalContext.current

            Scaffold(
                bottomBar = {
                    NavigationBar {
                        NavigationBarItem(
                            selected = selectedTab == 0,
                            onClick = { selectedTab = 0 },
                            icon = { Text("📊") },
                            label = { Text("Dashboard") }
                        )
                        NavigationBarItem(
                            selected = selectedTab == 1,
                            onClick = { selectedTab = 1 },
                            icon = { Text("🗺️") },
                            label = { Text("Map") }
                        )
                    }
                }
            ) { paddingValues ->
                Box(modifier = Modifier.fillMaxSize().padding(paddingValues)) {
                    when (selectedTab) {
                        0 -> DashboardScreen(
                            onExportPdf = {
                                val success = PdfGenerator.generateEmissionsReport(context)
                                if (success) {
                                    Toast.makeText(context, "PDF saved to Downloads folder!", Toast.LENGTH_LONG).show()
                                }
                            }
                        )
                        1 -> MapScreen()
                    }
                }
            }
        }
    }
}`;

  const pythonCode = `""\"
Sentinel-2 Multispectral River Garbage Semantic Segmentation Pipeline
Uses U-Net Architecture to segment plastic debris floating on waterways
""\"
import torch
import torch.nn as nn
import rasterio
import numpy as np

# 1. Calculate Indices for Waterway Segmentation & Floating Debris (FDI)
def process_sentinel2_bands(file_path):
    with rasterio.open(file_path) as src:
        # Sentinel-2 Multispectral Bands: B3 (Green), B4 (Red), B8 (Near Infrared)
        green = src.read(3).astype(np.float32)
        red = src.read(4).astype(np.float32)
        nir = src.read(8).astype(np.float32)
        
        # Calculate NDWI to mask out land areas
        # NDWI = (Green - NIR) / (Green + NIR)
        ndwi = (green - nir) / (green + nir + 1e-8)
        
        # Calculate Floating Debris Index (FDI)
        # Reflectance spikes in NIR band indicates floating garbage clusters on water
        fdi = nir - (red + (green - red) * 0.5)
        
        # Stack inputs for PyTorch Model: [NDWI, FDI, RGB Bands]
        features = np.stack([ndwi, fdi, red, green, nir], axis=0)
        return torch.tensor(features).unsqueeze(0) # Shape: [1, 5, H, W]

# 2. Define PyTorch U-Net Segmentation Network
class UNet(nn.Module):
    def __init__(self, in_channels=5, out_channels=1):
        super(UNet, self).__init__()
        
        def double_conv(in_c, out_c):
            return nn.Sequential(
                nn.Conv2d(in_c, out_c, kernel_size=3, padding=1),
                nn.ReLU(inplace=True),
                nn.Conv2d(out_c, out_c, kernel_size=3, padding=1),
                nn.ReLU(inplace=True)
            )
            
        self.encoder1 = double_conv(in_channels, 64)
        self.encoder2 = double_conv(64, 128)
        self.pool = nn.MaxPool2d(2)
        
        self.bottleneck = double_conv(128, 256)
        
        self.upconv = nn.ConvTranspose2d(256, 128, kernel_size=2, stride=2)
        self.decoder = double_conv(256, 64)
        self.final_conv = nn.Conv2d(64, out_channels, kernel_size=1)
        
    def forward(self, x):
        e1 = self.encoder1(x)
        e2 = self.encoder2(self.pool(e1))
        
        b = self.bottleneck(self.pool(e2))
        
        up = self.upconv(b)
        d = self.decoder(torch.cat([up, e2], dim=1))
        return torch.sigmoid(self.final_conv(d))

# 3. Model Training Protocol
def train_sentinel_pipeline():
    model = UNet(in_channels=5, out_channels=1)
    optimizer = torch.optim.Adam(model.parameters(), lr=1e-4)
    criterion = nn.BCELoss() # Binary classification for garbage pixels
    
    print("Initiating training protocol for Sentinel-2 River Garbage Detector...")
    for epoch in range(10):
        # inputs: [Batch, Bands(5), H, W], targets: binary mask of plastics [Batch, 1, H, W]
        inputs, targets = get_mock_sentinel_batch() 
        
        optimizer.zero_grad()
        outputs = model(inputs)
        loss = criterion(outputs, targets)
        loss.backward()
        optimizer.step()
        
        print(f"Epoch {epoch+1}/10 | Batch BCELoss: {loss.item():.4f}")`;

  return (
    <div className="sdk-grid">
      {/* Left Column */}
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', height: 'fit-content' }}>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Cpu size={16} className="text-secondary" />
          Vasundhara Mobile SDK
        </h4>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          Review localized Kotlin files and PyTorch algorithms. The complete native app code structure has been built in your workspace folder.
        </p>

        <div className="glass-panel" style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.7rem', background: 'var(--bg-secondary)' }}>
          <Folder size={14} className="text-secondary" />
          <span>Location: <b>/vasundhara-mobile-app</b></span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button 
            className={`btn ${playbookTab === 'kotlin' ? '' : 'btn-secondary'}`}
            onClick={() => setPlaybookTab('kotlin')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <Compass size={14} /> Kotlin Compose App
          </button>
          <button 
            className={`btn ${playbookTab === 'python' ? '' : 'btn-secondary'}`}
            onClick={() => setPlaybookTab('python')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <Terminal size={14} /> Python Sentinel ML
          </button>
        </div>
      </div>

      {/* Right Column: Code Viewport */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 800 }}>
          {playbookTab === 'kotlin' ? 'MainActivity.kt' : 'sentinel_unet_segmentation.py'}
        </span>
        <pre className="code-container">
          <code>
            {playbookTab === 'kotlin' ? kotlinCode : pythonCode}
          </code>
        </pre>
      </div>

    </div>
  );
}

export default DeveloperPlaybook;
