package com.vasundhara.ecosystem.api

import retrofit2.Response
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Query

// Retrofit payload classes
data class ScanPayload(
    val itemId: String,
    val category: String,
    val confidence: Int,
    val coordinateLat: Double,
    val coordinateLng: Double
)

data class ScanResponse(
    val success: Boolean,
    val carbonOffsetKg: Double,
    val pointsRewarded: Int
)

data class SatDebrisModel(
    val clusterId: String,
    val lat: Double,
    val lng: Double,
    val sizeSqMeters: Double,
    val severity: String
)

interface VasundharaApiService {
    
    // Upload local edge classifier scans
    @POST("api/v1/mobile/scans")
    suspend fun uploadEdgeScan(
        @Body payload: ScanPayload
    ): Response<ScanResponse>

    // Get live Sentinel-2 satellite river garbage locations
    @GET("api/v1/satellite/debris")
    suspend fun fetchSatelliteDebris(
        @Query("lat") lat: Double,
        @Query("lng") lng: Double
    ): Response<List<SatDebrisModel>>
}
