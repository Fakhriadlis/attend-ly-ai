import {
  BrainCircuit,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  MapPin,
  Sparkles,
} from 'lucide-react';

const AttendanceCard = ({
  status,
  attendance,
  loadingAction,
  dailyNotes,
  setDailyNotes,
  onClockIn,
  onClockOut,
}) => {
  if (status === 'LOADING') {
    return (
      <div className="bg-[#0F1420] border border-slate-800/90 rounded-2xl p-8 flex flex-col items-center justify-center h-56 space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
        <p className="text-sm text-slate-400">Memuat status presensi hari ini...</p>
      </div>
    );
  }

  if (status === 'NOT_CHECKED_IN') {
    return (
      <div className="bg-[#0F1420] border border-slate-800/90 p-6 sm:p-8 rounded-2xl shadow-xl shadow-black/30 space-y-6 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/25 mb-1">
                Menunggu Clock-In
              </span>
              <h3 className="text-lg font-bold text-white">Anda Belum Absen Masuk</h3>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400 leading-relaxed bg-[#0B0F19] p-4 rounded-xl border border-slate-800/80">
          Saat menekan tombol <strong className="text-slate-200">Clock In</strong>, sistem akan mengambil koordinat
          lokasi GPS perangkat Anda dan menerjemahkannya ke alamat kerja secara otomatis.
        </p>

        <button
          type="button"
          onClick={onClockIn}
          disabled={loadingAction}
          className="w-full py-3.5 px-5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-blue-600/25 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span>{loadingAction ? 'Mencatat Lokasi GPS...' : 'Clock In (Absen Masuk)'}</span>
        </button>
      </div>
    );
  }

  if (status === 'CHECKED_IN') {
    return (
      <div className="bg-[#0F1420] border border-slate-800/90 p-6 sm:p-7 rounded-2xl shadow-xl shadow-black/30 space-y-6 animate-fade-up">
        <div className="border-b border-slate-800/80 pb-5 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sudah Absen Masuk
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-[#0B0F19] px-3 py-1 rounded-lg border border-slate-800">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              {attendance?.clockIn || '-'} WIB
            </span>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-400 bg-[#0B0F19] p-3.5 rounded-xl border border-slate-800/80">
            <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{attendance?.formattedAddress || '-'}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Absen Keluar & Laporan Harian
            </h4>
            <span className="text-[11px] text-cyan-400 font-medium">Dianalisis Gemini AI</span>
          </div>

          <form onSubmit={onClockOut} className="space-y-4">
            <textarea
              rows="4"
              value={dailyNotes}
              onChange={(e) => setDailyNotes(e.target.value)}
              placeholder="Tuliskan ringkasan pekerjaan yang Anda selesaikan hari ini..."
              className="w-full p-3.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-sm text-slate-100 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-500 resize-none"
            />
            <button
              type="submit"
              disabled={loadingAction}
              className="w-full py-3.5 px-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-emerald-600/20 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>{loadingAction ? 'Menganalisis dengan Gemini AI...' : 'Clock Out (Absen Keluar)'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (status === 'COMPLETED') {
    const sentiment = attendance?.aiSentiment ? attendance.aiSentiment.toUpperCase() : null;
    const isPositive = sentiment?.includes('POSITIF') || sentiment === 'POSITIVE';
    const isNegative =
      sentiment?.includes('NEGATIF') || sentiment?.includes('STRES') || sentiment === 'NEGATIVE';

    return (
      <div className="bg-[#0F1420] border border-emerald-500/30 p-6 sm:p-7 rounded-2xl shadow-xl shadow-black/30 space-y-5 animate-fade-up">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-base">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span>Presensi Hari Ini Selesai</span>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
            COMPLETED
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#0B0F19] p-3.5 rounded-xl border border-slate-800/90">
            <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Jam Masuk</span>
            <strong className="text-base font-mono text-white mt-1 block">
              {attendance?.clockIn || '-'} WIB
            </strong>
          </div>
          <div className="bg-[#0B0F19] p-3.5 rounded-xl border border-slate-800/90">
            <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Jam Keluar</span>
            <strong className="text-base font-mono text-white mt-1 block">
              {attendance?.clockOut || '-'} WIB
            </strong>
          </div>
        </div>

        <div className="bg-[#0B0F19] p-4 rounded-xl border border-slate-800/90 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="text-xs font-bold text-slate-100 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-cyan-400" />
              Hasil Analisis Gemini AI
            </h4>

            <span
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase border ${
                isPositive
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : isNegative
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  : 'bg-slate-500/10 border-slate-500/30 text-slate-300'
              }`}
            >
              {attendance?.aiSentiment || 'NEUTRAL'}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            <strong className="text-slate-100">Ringkasan:</strong> {attendance?.aiSummary || '-'}
          </p>
        </div>
      </div>
    );
  }

  return null;
};

export default AttendanceCard;
