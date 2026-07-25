package com.vasundhara.ecosystem.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.mapbox.maps.MapView
import com.mapbox.maps.Style

@Composable
fun MapScreen() {
    Box(modifier = Modifier.fillMaxSize()) {
        // Native Mapbox mapping implementation
        AndroidView(
            factory = { context ->
                MapView(context).apply {
                    getMapboxMap().loadStyleUri(Style.SATELLITE_STREETS)
                }
            },
            modifier = Modifier.fillMaxSize()
        )

        // Floating layer selector indicator UI
        Card(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .padding(16.dp)
        ) {
            Row(
                modifier = Modifier.padding(12.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text("🛰️ Sentinel Satellite Overlay Active")
            }
        }
    }
}
