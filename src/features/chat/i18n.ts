import { createContext } from "react";
import type { Language } from "./types";
export const LanguageContext = createContext<Language>("id");

const englishTranslations: Record<string, string> = {
  "PENGATURAN APLIKASI": "APP SETTINGS",
  Pengaturan: "Settings",
  "Kelola provider AI, router, dan pencarian web dari satu tempat.":
    "Manage your AI provider, router, and web search in one place.",
  "Provider API": "AI Provider",
  "Provider, Base URL, model, dan API key": "Provider, base URL, model, and API key",
  "Router AI": "AI Router",
  "Atur beberapa API, rotasi, dan fallback": "Configure multiple APIs, rotation, and failover",
  "Pencarian web": "Web search",
  "Konfigurasi Tavily dan jenis pencarian": "Configure Tavily and search type",
  "Bahasa tampilan": "Display language",
  "Ollama (lokal)": "Ollama (local)",
  "Tutup pengaturan pencarian": "Close search settings",
  "Dapatkan API key OpenAI": "Get an OpenAI API key",
  "Dapatkan API key OpenRouter": "Get an OpenRouter API key",
  "Dapatkan API key Groq": "Get a Groq API key",
  "Dapatkan API key DeepSeek": "Get a DeepSeek API key",
  "Dapatkan API key Google AI Studio": "Get a Google AI Studio API key",
  "Dapatkan API key Mistral": "Get a Mistral API key",
  "Unduh Ollama (tidak perlu API key)": "Download Ollama (no API key required)",
  "Input suara memerlukan HTTPS atau localhost.": "Voice input requires HTTPS or localhost.",
  "Browser ini belum mendukung speech-to-text. Coba Chrome atau Edge.":
    "This browser does not support speech-to-text. Try Chrome or Edge.",
  "Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser.":
    "Microphone permission denied. Allow microphone access in browser settings.",
  "Layanan speech-to-text tidak diizinkan browser.":
    "Speech-to-text service is not allowed by the browser.",
  "Tidak ada suara yang terdeteksi. Coba bicara lebih dekat ke mikrofon.":
    "No speech detected. Try speaking closer to the microphone.",
  "Layanan speech-to-text mengalami masalah jaringan.":
    "Speech-to-text encountered a network problem.",
  "Input suara gagal. Periksa izin mikrofon browser.":
    "Voice input failed. Check your browser's microphone permissions.",
  "Gagal memulai mikrofon.": "Could not start the microphone.",
  "Tidak bisa memulai mikrofon.": "Could not start the microphone.",
  "Tidak bisa memulai mikrofon": "Could not start the microphone",
  "Tulis pertanyaan sebelum mengaktifkan pencarian web.":
    "Enter a question before enabling web search.",
  "Pencarian web belum dikonfigurasi. Atur key Tavily di server atau masukkan key pribadi melalui Pengaturan pencarian web.":
    "Web search is not configured. Set a Tavily key on the server or enter a personal key in Web search settings.",
  "Tambahkan minimal dua profil API untuk memakai mode router.":
    "Add at least two API profiles to use router mode.",
  "Nama model belum diisi.": "Model name has not been entered.",
  "Gunakan Base URL http:// atau https://.": "Use an http:// or https:// Base URL.",
  "Konfigurasi API tidak valid.": "Invalid API configuration.",
  "Jelaskan gambar yang saya lampirkan.": "Describe the image I attached.",
  "Ringkas isi file yang saya lampirkan.": "Summarize the contents of the attached file.",
  "KucAI beranda": "KucAI home",
  "Buka pengaturan": "Open settings",
  "Tutup Router AI": "Close AI router",
  "Aktifkan pencarian web": "Turn on web search",
  "Matikan pencarian web": "Turn off web search",
  "Pencarian web aktif untuk pesan berikutnya": "Web search is on for the next message",
  "Cari sumber terbaru di web": "Search the web for recent sources",
  "Lampiran siap dikirim": "Attachments ready to send",
  "Mendengar:": "Listening:",
  "Pilih gambar atau file teks": "Choose an image or text file",
  "Tulis pesan": "Write a message",
  "Tulis pesan untuk KucAI...": "Message KucAI...",
  "Mode gelap": "Dark mode",
  "Mode terang": "Light mode",
  "RUANG KERJA AI KAMU": "YOUR AI WORKSPACE",
  "Ada yang bisa": "How can I",
  "aku bantu?": "help you?",
  "Satu ruang untuk berpikir, membuat, dan menjelajahi berbagai kemungkinan.":
    "One space to think, create, and explore new possibilities.",
  "Jelaskan sesuatu": "Explain something",
  "Jelaskan konsep yang rumit dengan cara yang sederhana":
    "Explain a complex concept in simple terms",
  "Bantu menulis kode": "Help with coding",
  "Bantu saya merancang dan menulis sebuah fitur aplikasi":
    "Help me design and build an app feature",
  "Cari ide baru": "Find new ideas",
  "Berikan beberapa ide kreatif untuk proyek baru":
    "Give me some creative ideas for a new project",
  "Hapus semua percakapan": "Delete all conversations",
  "Lampirkan gambar atau file teks": "Attach an image or text file",
  "Input suara Bahasa Inggris": "English voice input",
  "AI sedang mengetik": "AI is typing",
  "Penyimpanan bermasalah": "Storage issue",
  "Riwayat di browser": "Browser history",
  "KONFIGURASI LOKAL": "LOCAL CONFIGURATION",
  "Pengaturan API": "API settings",
  "Hubungkan API yang kompatibel dengan format OpenAI. Pengaturan berlaku untuk browser ini.":
    "Connect an API compatible with the OpenAI format. These settings apply to this browser.",
  "Pilih provider sebelum memasukkan API key. Mengganti provider akan mengosongkan key.":
    "Choose a provider before entering an API key. Changing providers clears the key.",
  "Contoh lokal: Ollama native http://localhost:11434 atau OpenAI-compatible http://localhost:11434/v1. Jangan tambahkan endpoint chat.":
    "Local examples: native Ollama http://localhost:11434 or OpenAI-compatible http://localhost:11434/v1. Do not add the chat endpoint.",
  "Model lain (isi ID)": "Other model (enter ID)",
  "ID model custom": "Custom model ID",
  "API key (opsional untuk provider lokal)": "API key (optional for local providers)",
  "Masukkan API key provider": "Enter provider API key",
  "Simpan API key di browser ini": "Save API key in this browser",
  "Tanpa opsi di atas, API key hanya disimpan sementara di memori halaman. Request dikirim langsung dari browser ke provider.":
    "Without this option, the API key is kept only in page memory. Requests are sent directly from your browser to the provider.",
  "Muat daftar dari API": "Load list from API",
  "Model wajib diisi.": "Model is required.",
  "Nama model wajib diisi.": "Model name is required.",
  "Memuat...": "Loading...",
  "Batal": "Cancel",
  "Simpan pengaturan": "Save settings",
  "Base URL harus menggunakan http:// atau https://.": "Base URL must use http:// or https://.",
  "Gunakan URL http:// atau https://.": "Use an http:// or https:// URL.",
  "Base URL tidak valid.": "Invalid base URL.",
  "Provider tidak mengembalikan daftar model yang dikenali.":
    "The provider did not return a recognized model list.",
  "Periksa API key, URL, dan izin CORS.": "Check the API key, URL, and CORS permissions.",
  "PENCARIAN WEB": "WEB SEARCH",
  "Pengaturan pencarian": "Search settings",
  "Pencarian web sudah disediakan server KucAI; kamu tidak perlu memasukkan API key.":
    "Web search is provided by the KucAI server; you do not need to enter an API key.",
  "Masukkan API key Tavily pribadi atau minta pengelola aplikasi mengatur key di server.":
    "Enter your personal Tavily API key, or ask the app administrator to configure one on the server.",
  "Jenis pencarian": "Search type",
  "Web umum": "General web",
  "Berita terbaru": "Latest news",
  "API key Tavily pribadi": "Personal Tavily API key",
  "Masukkan API key Tavily": "Enter Tavily API key",
  "Tanpa opsi simpan, key hanya berada di memori halaman. Request diteruskan ke Tavily melalui server KucAI.":
    "Without saving, the key stays only in page memory. Requests are forwarded to Tavily through the KucAI server.",
  "Dokumentasi API Tavily ↗": "Tavily API documentation ↗",
  "API key Tavily wajib diisi untuk mencari di web.": "A Tavily API key is required for web search.",
  "PILIHAN ROUTER": "ROUTER OPTIONS",
  "Multi API": "Multiple APIs",
  "Atur profil Router di sini. Untuk memakainya, pilih Router API sebagai sumber aktif di Pengaturan.":
    "Manage Router profiles here. To use them, select Router API as the active source in Settings.",
  "Router API sedang aktif. Atur strategi dan urutan profil yang akan dipakai. API key profil hanya disimpan jika opsi simpan dipilih.":
    "Router API is active. Configure the strategy and profile order. Profile API keys are stored only when the save option is selected.",
  "API yang digunakan": "API source",
  "Single API": "Single API",
  "Router API": "Router API",
  "Model belum diisi": "Model not set",
  "Tambahkan minimal dua profil untuk mengaktifkan Router API.":
    "Add at least two profiles to enable Router API.",
  "profil tersedia": "profiles available",
  "Rotasi aktif": "rotation active",
  "Fallback aktif": "failover active",
  "Strategi Router": "Router strategy",
  "Berikutnya": "Next",
  "Belum ada profil": "No profiles",
  "Urutan profil menentukan giliran model dan urutan fallback. API key yang tidak dipilih untuk disimpan hanya berada di memori halaman.":
    "Profile order determines model rotation and failover order. API keys not set to be saved remain only in page memory.",
  "Mode penggunaan API": "API usage mode",
  "Satu API — pakai Pengaturan API": "Single API — use API settings",
  "Rotasi model per percakapan": "Rotate models per conversation",
  "Fallback saat error atau tanpa jawaban": "Fail over on errors or empty responses",
  "Setiap pesan baru bergiliran sesuai urutan profil. Percakapan baru mulai dari profil pertama.":
    "Each new message rotates through profiles in order. New conversations start with the first profile.",
  "Setiap pesan mencoba profil dari urutan pertama. Jika gagal sebelum menghasilkan teks, lanjut ke profil berikutnya.":
    "Each message tries profiles in order. If a profile fails before generating text, the next one is tried.",
  "Mode ini menggunakan konfigurasi di Pengaturan API dan tidak memakai daftar profil router.":
    "This mode uses the configuration in API settings and does not use router profiles.",
  "Jika stream sudah mengirim sebagian jawaban lalu terputus, router tidak mengulang ke API lain agar jawaban tidak tercampur.":
    "If a stream disconnects after sending part of an answer, the router will not retry another API to avoid mixing responses.",
  "Daftar API": "API profiles",
  "Urutan dari atas ke bawah dipakai oleh router.": "The router uses profiles in top-to-bottom order.",
  "+ Tambah API": "+ Add API",
  "Belum ada profil. Tambahkan profil untuk memakai rotasi atau fallback.":
    "No profiles yet. Add profiles to use rotation or failover.",
  "Nama profil": "Profile name",
  "Model custom...": "Custom model...",
  "ID model": "Model ID",
  "Masukkan ID model": "Enter model ID",
  "Simpan key di browser ini": "Save key in this browser",
  "Simpan router": "Save router",
  "Ikuti jawaban sampai selesai": "Follow the answer to the end",
  "Ke jawaban terbaru": "Go to the latest answer",
  "Profil": "Profile",
  "Nama obrolan": "Chat name",
  "Simpan": "Save",
  "Rotasi per chat": "Rotate per chat",
  "Failover API": "API failover",
  "Mode router memerlukan minimal dua profil API.": "Router mode requires at least two API profiles.",
  "Nama profil dan model wajib diisi.": "Profile name and model are required.",
  "Pindahkan profil ke atas": "Move profile up",
  "Pindahkan profil ke bawah": "Move profile down",
  "Hapus profil": "Remove profile",
  "Percakapan baru": "New chat",
  "Cari percakapan": "Search chats",
  RIWAYAT: "HISTORY",
  "Memuat riwayat browser...": "Loading browser history...",
  "Tidak ada percakapan yang cocok.": "No matching conversations.",
  "Percakapan lokal akan muncul di sini.": "Your local conversations will appear here.",
  "Tersimpan di browser": "Saved in browser",
  "Hanya di perangkat ini": "Only on this device",
  "Mode lokal": "Local mode",
  "Tanpa akun & database": "No account or database",
  Hapus: "Delete",
  "Tidak bisa menghapus riwayat browser.": "Could not delete browser history.",
  "Hapus semua percakapan yang tersimpan di browser?":
    "Delete all conversations saved in this browser?",
  "Tutup menu": "Close menu",
  "Buka atau tutup menu": "Open or close menu",
  "Tutup sidebar": "Close sidebar",
  "Buka atau tutup sidebar": "Open or close sidebar",
  "Ubah lebar sidebar": "Resize sidebar",
  "Geser untuk mengubah lebar sidebar; gunakan tombol panah kiri/kanan":
    "Drag to resize the sidebar; use the left/right arrow keys",
  "Opsi obrolan": "Chat options",
  "Aksi obrolan": "Chat actions",
  Pin: "Pin",
  "Lepas pin": "Unpin",
  "Ganti nama": "Rename",
  "Simpan nama obrolan": "Save chat name",
  "Batalkan ubah nama": "Cancel rename",
  "Nama obrolan tidak boleh kosong.": "Chat name cannot be empty.",
  "Hapus lampiran": "Remove attachment",
  "Tutup pengaturan": "Close settings",
  Provider: "Provider",
  "Base URL": "Base URL",
  "API key": "API key",
  "(opsional untuk provider lokal)": "(optional for local providers)",
  "Model": "Model",
  "Contoh: model-name": "Example: model-name",
  "tanpa detail": "no details",
  "Provider mengembalikan": "Provider returned",
  "Provider tidak mengirim stream respons.":
    "The provider did not return a response stream.",
  "Provider tidak memberikan teks jawaban.":
    "The provider did not return any answer text.",
  "Ollama tidak memberikan teks jawaban.":
    "Ollama did not return any answer text.",
  "Semua profil API gagal memberikan jawaban.":
    "All API profiles failed to return an answer.",
  "Jawaban parsial sudah diterima, jadi profil lain tidak dicoba.":
    "A partial answer was received, so other profiles were not tried.",
  "Terjadi kesalahan saat mengirim pesan.":
    "An error occurred while sending the message.",
  "Tidak dapat menghubungi pencarian web KucAI.":
    "Could not reach KucAI web search.",
  "Pencarian web mengirim respons yang tidak valid.":
    "Web search returned an invalid response.",
  "Format hasil pencarian web tidak dikenali.":
    "The web search response format was not recognized.",
  "Request gagal.": "The request failed.",
  "Web aktif": "Web on",
  "Cari di web": "Search web",
  "Lampirkan file atau gambar": "Attach a file or image",
  Lampirkan: "Attach",
  "Disimpan di browser": "Saved in browser",
  "Enter untuk mengirim": "Press Enter to send",
  "Berhenti merekam": "Stop recording",
  "Mulai input suara": "Start voice input",
  "Input suara Bahasa Indonesia": "Indonesian voice input",
  "Kirim pesan": "Send message",
  "Hentikan jawaban": "Stop response generation",
  "Gambar memerlukan model vision. File teks: TXT, MD, CSV, JSON, XML. Mikrofon mendukung browser tertentu.":
    "Images require a vision model. Text files: TXT, MD, CSV, JSON, XML. Microphone support depends on your browser.",
  "Riwayat tersimpan hanya di browser ini. AI dapat membuat kesalahan.":
    "History is stored only in this browser. AI can make mistakes.",
  "Tutup pesan error": "Dismiss error",
  "Reset cache": "Reset cache",
  "Aktifkan mode gelap": "Turn on dark mode",
  "Aktifkan mode terang": "Turn on light mode",
  "Bahasa Indonesia": "Bahasa Indonesia",
  English: "English",
};

export function localize(language: Language, text: string) {
  return language === "en" ? englishTranslations[text] ?? text : text;
}

export function localizeError(language: Language, text: string): string {
  const exact = localize(language, text);
  if (exact !== text) return exact;

  const partialAnswerSuffix =
    " Jawaban parsial sudah diterima, jadi profil lain tidak dicoba.";
  if (text.endsWith(partialAnswerSuffix)) {
    const message = text.slice(0, -partialAnswerSuffix.length);
    return `${localizeError(language, message)}${localize(language, partialAnswerSuffix)}`;
  }

  const allProfilesPrefix = "Semua profil API gagal:\n";
  if (text.startsWith(allProfilesPrefix)) {
    const failures: string[] = text
      .slice(allProfilesPrefix.length)
      .split("\n")
      .map((failure) => {
        const separator = failure.indexOf(": ");
        if (separator < 0) return localizeError(language, failure);
        const profile = failure.slice(0, separator);
        const reason = failure.slice(separator + 2);
        return `${profile}: ${localizeError(language, reason)}`;
      });
    return language === "en"
      ? `All API profiles failed:\n${failures.join("\n")}`
      : `Semua profil API gagal:\n${failures.join("\n")}`;
  }

  const providerResponse =
    /^Provider mengembalikan\s+(\d+):\s*([\s\S]*)$/i.exec(text);
  if (providerResponse) {
    const [, status, details] = providerResponse;
    return language === "en"
      ? `Provider returned HTTP ${status}: ${details || "no details"}`
      : `Provider mengembalikan HTTP ${status}: ${details || "tanpa detail"}`;
  }

  const englishProviderResponse =
    /^Provider returned (?:HTTP )?(\d+):\s*([\s\S]*)$/i.exec(text);
  if (englishProviderResponse && language === "id") {
    const [, status, details] = englishProviderResponse;
    return `Provider mengembalikan HTTP ${status}: ${details || "tanpa detail"}`;
  }

  const failoverNotice = /^(.+?) gagal\. Mencoba (.+?)\.\.\.$/i.exec(text);
  if (failoverNotice && language === "en") {
    return `${failoverNotice[1]} failed. Trying ${failoverNotice[2]}...`;
  }

  const repeatedTokenError =
    /\bprediction aborted\b.*\btoken repeat limit reached\b/i.exec(text);
  if (repeatedTokenError) {
    const profile = text.slice(0, repeatedTokenError.index);
    return language === "en"
      ? `${profile}Prediction stopped because the model exceeded its token repetition limit.`
      : `${profile}Prediksi dihentikan karena model mengulang token terlalu sering.`;
  }

  const providerMatch = /^Gagal menghubungi\s+(.+?)\./i.exec(text);
  const timeout =
    /\b(?:timeout|timed out|time out|etimedout|deadline exceeded)\b|waktu(?:nya)? habis/i.test(
      text,
    );
  if (timeout) {
    const target = providerMatch?.[1];
    return language === "en"
      ? `The request${target ? ` to ${target}` : ""} timed out. Check the Base URL, network, and provider server.`
      : `Permintaan${target ? ` ke ${target}` : ""} melewati batas waktu. Periksa Base URL, koneksi jaringan, dan server provider.`;
  }

  if (/\b(?:aborterror|aborted|operation was aborted)\b/i.test(text)) {
    return language === "en"
      ? "The API request was cancelled before it finished."
      : "Permintaan API dibatalkan sebelum selesai.";
  }

  const networkFailure =
    /\b(?:failed to fetch|fetch failed|load failed|networkerror|network error|network request failed|err_connection_[a-z_]+|connection refused|cors)\b/i.test(
      text,
    );
  if (providerMatch || networkFailure) {
    const target = providerMatch?.[1];
    const isOllama = target?.toLowerCase().includes("ollama") ?? false;
    if (language === "en") {
      return isOllama
        ? `Could not connect to ${target}. Make sure Ollama is running, the Base URL is reachable, and the app origin is allowed by OLLAMA_ORIGINS.`
        : `Could not connect to ${target ?? "the API"}. Check the Base URL, network connection, and provider CORS permissions.`;
    }
    return isOllama
      ? `Tidak bisa terhubung ke ${target}. Pastikan Ollama berjalan, Base URL dapat dijangkau, dan origin aplikasi diizinkan oleh OLLAMA_ORIGINS.`
      : `Tidak bisa terhubung ke ${target ?? "API"}. Periksa Base URL, koneksi jaringan, dan izin CORS provider.`;
  }

  return text;
}

