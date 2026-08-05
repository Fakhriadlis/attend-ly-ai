import React from 'react';

const AttendanceCard = ({
  status,
  attendance,
  loadingAction,
  dailyNotes,
  setDailyNotes,
  onClockIn,
  onClockOut
}) => {
  if (status === 'LOADING') {
    return (
      <div className="flex justify-center items-center h-48 bg-[#161A1D] border border-[#2C333A] rounded-2xl">
        <p className="text-sm text-[#596773] animate-pulse">Memuat status absensi...</p>
      </div>
    );
  }

  if (status === 'NOT_CHECKED_IN') {
    return (
      <div className="bg-[#161A1D] border border-[#2C333A] p-6 rounded-2xl shadow-xl text-center space-y-4">
        <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto text-blue-400 text-xl">
          📍
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#DEE4EA]">Anda Belum Absen Masuk</h3>
          <p className="text-xs text-[#596773] mt-1">
            Sistem akan mencatat koordinat lokasi GPS Anda saat menekan tombol di bawah.
          </p>
        </div>
        <button
          onClick={onClockIn}
          disabled={loadingAction}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-blue-600/20 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loadingAction ? 'Mencatat Lokasi GPS...' : '📍 Clock In (Absen Masuk)'}
        </button>
      </div>
    );
  }

  if (status === 'CHECKED_IN') {
    return (
      <div className="bg-[#161A1D] border border-[#2C333A] p-6 rounded-2xl shadow-xl space-y-5">
        <div className="border-b border-[#2C333A] pb-4">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            ✓ Sudah Absen Masuk
          </span>
          <div className="mt-3 text-sm text-[#C7D1DB]">
            Waktu Masuk: <strong className="text-[#DEE4EA] font-mono">{attendance?.clockIn || '-'} WIB</strong>
          </div>
          <p className="text-xs text-[#596773] mt-1 truncate">
            Lokasi: {attendance?.formattedAddress || '-'}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#DEE4EA] mb-2">Absen Keluar & Laporan Harian</h4>
          <form onSubmit={onClockOut} className="space-y-4">
            <textarea
              rows="4"
              value={dailyNotes}
              onChange={(e) => setDailyNotes(e.target.value)}
              placeholder="Contoh: Hari ini berhasil menyelesaikan bug modul pembayaran..."
              className="w-full p-3 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-blue-500 transition-colors placeholder:text-[#596773] resize-none"
            />
            <button
              type="submit"
              disabled={loadingAction}
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg shadow-emerald-600/20 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {loadingAction ? 'Menganalisis dengan Gemini AI...' : '🚀 Clock Out (Absen Keluar)'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (status === 'COMPLETED') {
    const sentiment = attendance?.aiSentiment ? attendance.aiSentiment.toUpperCase() : null;
    const isPositive = sentiment?.includes('POSITIF') || sentiment === 'POSITIVE';
    const isNegative = sentiment?.includes('NEGATIF') || sentiment?.includes('STRES') || sentiment === 'NEGATIVE';

    return (
      <div className="bg-[#161A1D] border border-emerald-500/30 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-base">
          <span>✅</span> Absensi Hari Ini Selesai
        </div>

        <div className="text-xs text-[#596773] bg-[#101214] p-3 rounded-xl border border-[#2C333A] flex justify-between font-mono">
          <span>Masuk: <strong className="text-[#DEE4EA]">{attendance?.clockIn} WIB</strong></span>
          <span>Keluar: <strong className="text-[#DEE4EA]">{attendance?.clockOut} WIB</strong></span>
        </div>

        <div className="bg-[#101214] p-4 rounded-xl border border-[#2C333A] space-y-3">
          <h4 className="text-xs font-semibold text-[#DEE4EA] flex items-center gap-1.5">
            🤖 Hasil Analisis Gemini AI
          </h4>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#596773]">Sentimen Kerja:</span>
            <span
              className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase border ${
                isPositive
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : isNegative
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  : 'bg-gray-500/10 border-gray-500/30 text-gray-400'
              }`}
            >
              {attendance?.aiSentiment || 'NEUTRAL'}
            </span>
          </div>

          <div className="text-xs text-[#C7D1DB] leading-relaxed">
            <strong className="text-[#DEE4EA]">Ringkasan:</strong> {attendance?.aiSummary || '-'}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default AttendanceCard;