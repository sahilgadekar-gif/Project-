package com.vasundhara.ecosystem.data

import androidx.room.*
import kotlinx.coroutines.flow.Flow

// Offline caching Room entity representing a completed waste scan
@Entity(tableName = "offline_scans")
data class OfflineScan(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val timestamp: Long,
    val category: String,
    val pointsEarned: Int,
    val isSynced: Boolean = false
)

@Dao
interface ScanDao {
    @Query("SELECT * FROM offline_scans ORDER BY timestamp DESC")
    fun getAllScans(): Flow<List<OfflineScan>>

    @Query("SELECT * FROM offline_scans WHERE isSynced = 0")
    suspend fun getUnsyncedScans(): List<OfflineScan>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertScan(scan: OfflineScan)

    @Update
    suspend fun updateScan(scan: OfflineScan)
}

@Database(entities = [OfflineScan::class], version = 1)
abstract class LocalDatabase : RoomDatabase() {
    abstract fun scanDao(): ScanDao
}
