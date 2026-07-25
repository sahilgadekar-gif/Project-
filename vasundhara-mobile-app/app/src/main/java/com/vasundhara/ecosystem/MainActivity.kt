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
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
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
                    NavigationBar(
                        containerColor = MaterialTheme.colorScheme.surfaceVariant
                    ) {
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
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(paddingValues)
                ) {
                    when (selectedTab) {
                        0 -> DashboardScreen(
                            onExportPdf = {
                                val success = PdfGenerator.generateEmissionsReport(context)
                                if (success) {
                                    Toast.makeText(context, R.string.pdf_saved, Toast.LENGTH_LONG).show()
                                } else {
                                    Toast.makeText(context, "Failed to compile PDF document", Toast.LENGTH_SHORT).show()
                                }
                            }
                        )
                        1 -> MapScreen()
                    }
                }
            }
        }
    }
}
