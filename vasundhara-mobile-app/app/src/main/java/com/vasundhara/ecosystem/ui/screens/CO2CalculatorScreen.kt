package com.vasundhara.ecosystem.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CO2CalculatorScreen(onExportPdf: (Double, List<String>) -> Unit) {
    var distance by remember { mutableStateOf("25") }
    var vehicleType by remember { mutableStateOf("Petrol Car") }
    var electricity by remember { mutableStateOf("12") }
    var waste by remember { mutableStateOf("3") }

    val distVal = distance.toDoubleOrNull() ?: 0.0
    val elecVal = electricity.toDoubleOrNull() ?: 0.0
    val wasteVal = waste.toDoubleOrNull() ?: 0.0

    val travelFactor = when (vehicleType) {
        "Petrol Car" -> 0.18
        "Diesel Car" -> 0.22
        "Electric Vehicle (EV)" -> 0.05
        "Motorcycle/Bike" -> 0.08
        else -> 0.03 // Transit
    }

    val travelEmissions = distVal * travelFactor
    val electricityEmissions = elecVal * 0.82
    val wasteEmissions = wasteVal * 0.45
    val totalEmissions = travelEmissions + electricityEmissions + wasteEmissions

    // Generate dynamic mitigation steps list
    val mitigationSteps = remember(travelEmissions, electricityEmissions, wasteEmissions) {
        val steps = mutableListOf<String>()
        if (travelEmissions >= electricityEmissions && travelEmissions >= wasteEmissions) {
            steps.add("Swap 50% of driving for public transit to offset travel emissions.")
            steps.add("Transition to an EV charged with municipal solar grids.")
        } else if (electricityEmissions >= travelEmissions && electricityEmissions >= wasteEmissions) {
            steps.add("Install standard solar panels (reduces grid footprint by 82%).")
            steps.add("Upgrade legacy light fixtures and switch off phantom appliance loads.")
        } else {
            steps.add("Implement home composting for organic waste (saves methane output).")
            steps.add("Increase dry recycling sorting rate to 80% to lower waste emissions.")
        }
        steps
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Column {
                Text(
                    text = "Daily CO₂ Footprint Calculator",
                    style = MaterialTheme.typography.headlineMedium,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "Input variables to compile and export formal audit compliance reports",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.secondary
                )
            }
        }

        // Form Card
        item {
            Card(modifier = Modifier.fillMaxWidth()) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedTextField(
                        value = distance,
                        onValueChange = { distance = it },
                        label = { Text("Daily Travel Distance (km)") },
                        modifier = Modifier.fillMaxWidth()
                    )

                    // Dropdown simulation or basic selection
                    Text("Select Transit Type:", style = MaterialTheme.typography.labelSmall)
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        listOf("Petrol Car", "EV", "Transit").forEach { type ->
                            ElevatedFilterChip(
                                selected = vehicleType.contains(type, ignoreCase = true),
                                onClick = { vehicleType = if(type == "EV") "Electric Vehicle (EV)" else if(type == "Transit") "Transit" else "Petrol Car" },
                                label = { Text(type) }
                            )
                        }
                    }

                    OutlinedTextField(
                        value = electricity,
                        onValueChange = { electricity = it },
                        label = { Text("Electricity Consumption (kWh/day)") },
                        modifier = Modifier.fillMaxWidth()
                    )

                    OutlinedTextField(
                        value = waste,
                        onValueChange = { waste = it },
                        label = { Text("Solid Waste Generated (kg/day)") },
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }
        }

        // Output Display Card
        item {
            val rating = if (totalEmissions < 5.0) "LOW" else if (totalEmissions < 15.0) "MEDIUM" else "HIGH"
            Card(
                modifier = Modifier.fillMaxWidth(),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("Calculated Daily Emissions", style = MaterialTheme.typography.labelMedium)
                    Text(
                        text = String.format("%.2f kg CO₂/day", totalEmissions),
                        style = MaterialTheme.typography.headlineLarge,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Impact Rating: $rating",
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = MaterialTheme.colorScheme.primary
                    )
                }
            }
        }

        // Action Buttons
        item {
            Button(
                onClick = { onExportPdf(totalEmissions, mitigationSteps) },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Generate SPCB PDF Report")
            }
        }
    }
}
