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
      <div className="bg-white border border-[#0A0A0A] p-8 flex flex-col items-center justify-center h-56 space-y-3">
        <div className="w-6 h-6 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-mono uppercase tracking-[0.06em] text-[#52524E]">
          Memuat status presensi hari ini...
        </p>
      </div>
    );
  }

  if (status === 'NOT_CHECKED_IN') {
    return (
      <div className="bg-white border border-[#0A0A0A] p-6 sm:p-8 space-y-6 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DCDCD6]">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-[0.06em] bg-amber-50 text-amber-800 border border-amber-400 mb-1.5">
                Menunggu Clock-In
              </span>
              <h3 className="text-lg font-bold text-[#0A0A0A]">Anda Belum Absen Masuk</h3>
            </div>
          </div>
        </div>

        <p className="text-sm text-[#52524E] leading-relaxed bg-[#FAFAF8] p-4 border border-[#DCDCD6]">
          Saat menekan tombol <strong className="text-[#0A0A0A]">Clock In</strong>, sistem akan mengambil koordinat
          lokasi GPS perangkat Anda dan menerjemahkannya ke alamat kerja secara otomatis.
        </p>

        <button
          type="button"
          onClick={onClockIn}
          disabled={loadingAction}
          className="w-full py-3.5 px-5 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          <span>{loadingAction ? 'Mencatat Lokasi GPS...' : 'Clock In (Absen Masuk)'}</span>
        </button>
      </div>
    );
  }

  if (status === 'CHECKED_IN') {
    return (
      <div className="bg-white border border-[#0A0A0A] p-6 sm:p-8 space-y-6 animate-fade-up">
        <div className="border-b border-[#DCDCD6] pb-5 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-[0.06em] bg-emerald-50 text-emerald-800 border border-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sudah Absen Masuk
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0A0A0A] bg-[#FAFAF8] px-3 py-1 border border-[#DCDCD6]">
              <Clock className="w-3.5 h-3.5 text-[#0A0A0A]" />
              {attendance?.clockIn || '-'} WIB
            </span>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#52524E] bg-[#FAFAF8] p-3.5 border border-[#DCDCD6]">
            <MapPin className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" />
            <span className="leading-relaxed font-mono">{attendance?.formattedAddress || '-'}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#0A0A0A] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0A0A0A]" />
              Absen Keluar & Laporan Harian
            </h4>
            <span className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#52524E] border border-[#DCDCD6] px-2 py-0.5 bg-[#FAFAF8]">
              Dianalisis Gemini AI
            </span>
          </div>

          <form onSubmit={onClockOut} className="space-y-4">
            <textarea
              rows="4"
              value={dailyNotes}
              onChange={(e) => setDailyNotes(e.target.value)}
              placeholder="Tuliskan ringkasan pekerjaan yang Anda selesaikan hari ini..."
              className="w-full p-3.5 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors placeholder:text-[#787872] resize-none"
            />
            <button
              type="submit"
              disabled={loadingAction}
              className="w-full py-3.5 px-5 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer inline-flex items-center justify-center gap-2"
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
      <div className="bg-white border border-[#0A0A0A] p-6 sm:p-8 space-y-6 animate-fade-up">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-4 border-b border-[#DCDCD6]">
          <div className="flex items-center gap-2.5 text-[#0A0A0A] font-bold text-base">
            <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span>Presensi Hari Ini Selesai</span>
          </div>
          <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.08em] bg-emerald-50 text-emerald-800 border border-emerald-400">
            COMPLETED
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px bg-[#DCDCD6] border border-[#DCDCD6]">
          <div className="bg-[#FAFAF8] p-4">
            <span className="block text-[10px] font-mono text-[#787872] uppercase tracking-[0.08em]">
              Jam Masuk
            </span>
            <strong className="text-lg font-mono text-[#0A0A0A] mt-1 block">
              {attendance?.clockIn || '-'} WIB
            </strong>
          </div>
          <div className="bg-[#FAFAF8] p-4">
            <span className="block text-[10px] font-mono text-[#787872] uppercase tracking-[0.08em]">
              Jam Keluar
            </span>
            <strong className="text-lg font-mono text-[#0A0A0A] mt-1 block">
              {attendance?.clockOut || '-'} WIB
            </strong>
          </div>
        </div>

        <div className="bg-[#FAFAF8] p-4 border border-[#DCDCD6] space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-[0.06em] text-[#0A0A0A] flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-[#0A0A0A]" />
              Hasil Analisis Gemini AI
            </h4>

            <span
              className={`px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase border ${
                isPositive
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                  : isNegative
                  ? 'bg-rose-50 border-rose-400 text-rose-800'
                  : 'bg-white border-[#DCDCD6] text-[#52524E]'
              }`}
            >
              {attendance?.aiSentiment || 'NEUTRAL'}
            </span>
          </div>

          <p className="text-xs text-[#52524E] leading-relaxed">
            <strong className="text-[#0A0A0A]">Ringkasan:</strong> {attendance?.aiSummary || '-'}
          </p>
        </div>
      </div>
    );
  }

  return null;
};

export default AttendanceCard;
