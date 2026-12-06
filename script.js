/**
 * =========================================================================
 * ZIFZI // MFW PORTFOLIO ENGINE (AURALYS CARD + MECHA HUD + BONGKAR PASANG)
 * =========================================================================
 * Semua data utama, foto, barcode IG, playlist lagu (link YouTube langsung),
 * kontak langsung, dan pengaturan form kontak diatur di PORTFOLIO_CONFIG.
 */

const PORTFOLIO_CONFIG = {
    /* ---------------------------------------------------------------------
       1. PROFIL & IDENTITAS UTAMA (HERO, BIODATA, LANYARD & BARCODE IG)
       --------------------------------------------------------------------- */
    profile: {
        brand: "[ ZIFZI // PORTFOLIO SYSTEM ]",
        fullName: "Muhammad Fauzi Wibowo",
        nickname: "Fauzi / Zifzi",
        cardTopBrand: "Zifzi",
        cardDisplayName: "Fauzi",
        greeting: "Halo! Saya Fauzi (Zifzi)",
        tagline: "Siswa Pengembangan Gim · 3D Vehicle Modeling & Kreatif Teknis",
        bio: "Saya adalah pelajar Pengembangan Gim yang memiliki minat kuat pada dunia kreatif seperti pembuatan gim, pemodelan 3D khususnya kendaraan, serta eksplorasi teknis di balik sistem yang saling berkesinambungan. Saya tertarik mengamati detail bentuk, modifikasi, dan livery pada moda transportasi seperti bus dan kereta, serta memiliki ketertarikan pada robotika sejak mengikuti ekstrakurikuler dan kompetisi soccer robot di tingkat MI.",
        education: "Kelas XI — Pengembangan Gim, SMKN 1 Nganjuk",
        location: "Kertosono, Nganjuk",
        role: "Ketua Kelas XI-PGIM 2",
        status: "Terbuka untuk PKL / Kolaborasi Proyek",
        photoSrc: "profile.jpg",
        lanyardName: "FAUZI",
        lanyardSubtitle: "GAME DEV • 3D ART",
        instagramHandle: "@zifzi_",
        instagramUrl: "https://instagram.com/zifzi_",
        barcodeSrc: "barcode.png"
    },

    /* ---------------------------------------------------------------------
       2. KONFIGURASI MUSIK & LIKE PADA KARTU PROFIL HERO
       - Cukup tempel link YouTube biasa ke `youtubeUrl` (contoh: "https://youtu.be/...")
       - Jika `youtubeUrl` dikosongkan, otomatis pakai `audioUrl` atau synth loop lembut.
       - Jika jumlah lagu === 1: Prev/Next mundur/maju durasi (-10s / +10s).
       - Jika jumlah lagu > 1: Prev/Next pindah ke lagu sebelumnya/berikutnya.
       --------------------------------------------------------------------- */
    music: {
        initialLikes: 12,
        seekStepSeconds: 10,
        playlist: [
            {
                id: "track-1",
                title: "Somebody's Pleasure (Extended Version)",
                artist: "Aziz Hedra",
                youtubeUrl: "",
                audioUrl: "Aziz Hedra - Somebody's Pleasure (Extended Version) [rKVeFzox2pg].mp3",
                synthNotes: [220, 277.18, 329.63, 440]
            },
            {
                id: "track-2",
                title: "Penyangkalan",
                artist: "for Revenge",
                youtubeUrl: "",
                audioUrl: "for Revenge - Penyangkalan (Official Music Video) [yd1bQpQLcoY].mp3",
                synthNotes: [196, 246.94, 293.66, 392]
            },
            {
                id: "track-3",
                title: "[Judul Lagu / Link YT 03]",
                artist: "[Artis / Channel 03]",
                youtubeUrl: "",
                audioUrl: "fahhh.mp3",
                synthNotes: [246.94, 311.13, 369.99, 493.88]
            },
            {
                id: "track-4",
                title: "[Judul Lagu / Link YT 04]",
                artist: "[Artis / Channel 04]",
                youtubeUrl: "",
                audioUrl: "catlaugh.mp3",
                synthNotes: [174.61, 220, 261.63, 349.23]
            }
        ]
    },

    /* ---------------------------------------------------------------------
       3. DAFTAR TOOLS, TEKNOLOGI & KEMAMPUAN
       --------------------------------------------------------------------- */
    skills: [
        {
            category: "Game & 3D Modeling",
            items: [
                "Game Development Dasar",
                "3D Game Assets Modeling & Livery Detail",
                "Eksplorasi Sistem Mekanik & Simulasi"
            ]
        },
        {
            category: "Web & Pemrograman",
            items: [
                "HTML5 Semantik, CSS3 & JavaScript",
                "Aplikasi Web Fungsional & Prototipe"
            ]
        },
        {
            category: "Hardware & Robotika",
            items: [
                "Ekstrakurikuler Soccer Robot (Pengalaman MI)",
                "Eksperimen Mikrokontroler & LED Matrix"
            ]
        },
        {
            category: "Kepemimpinan & Analisis",
            items: [
                "Koordinasi & Kepemimpinan Kelas (Ketua Kelas XI-PGIM2)",
                "Analisis Sistem & Dokumentasi Terstruktur"
            ]
        }
    ],

    /* ---------------------------------------------------------------------
       4. DATA CURRICULUM VITAE (CV)
       --------------------------------------------------------------------- */
    cv: {
        headline: "Siswa Pengembangan Gim — SMKN 1 Nganjuk | Kertosono, Nganjuk",
        contactLine: "[Placeholder Kontak CV: WhatsApp · GitHub · Instagram]",
        summary: "Pelajar SMK jurusan Pengembangan Gim yang berfokus pada pengembangan gim, pemodelan 3D kendaraan, serta pemahaman alur sistem teknologi dan transportasi secara terstruktur. Terbiasa bekerja sistematis, komunikatif dalam koordinasi kelas, dan adaptif mempelajari perangkat lunak maupun perangkat keras.",
        education: [
            {
                institution: "SMKN 1 Nganjuk",
                period: "Juli 2025 – 2028 (Estimasi)",
                major: "Jurusan Pengembangan Gim (Saat ini Kelas XI)",
                note: "[Placeholder catatan akademik / proyek jurusan]"
            },
            {
                institution: "MTsN 1 Nganjuk",
                period: "Juli 2022 – 2025",
                major: "Pendidikan Menengah Pertama",
                note: "[Placeholder catatan kegiatan / prestasi]"
            },
            {
                institution: "MI Aisyiyah Kertosono",
                period: "Juli 2016 – 2022",
                major: "Pendidikan Dasar",
                note: "Mengikuti ekstrakurikuler robotika dan kompetisi pengoperasian soccer robot."
            },
            {
                institution: "TK Aisyiyah Busthanul Athfal 2 Kertosono",
                period: "Juli 2014 – 2016",
                major: "Pendidikan Anak Usia Dini",
                note: ""
            }
        ],
        experiences: [
            {
                title: "Ketua Kelas XI-PGIM2 — SMKN 1 Nganjuk",
                period: "[Placeholder Periode]",
                note: "[Placeholder deskripsi tanggung jawab koordinasi kelas dan komunikasi]",
                isPlaceholder: false
            },
            {
                title: "[Placeholder Pengalaman / Kepanitiaan / Kegiatan]",
                period: "[Tahun]",
                note: "[Slot bongkar pasang: tambahkan atau hapus melalui PORTFOLIO_CONFIG.cv.experiences]",
                isPlaceholder: true
            }
        ],
        skillsSummary: [
            {
                label: "Keahlian Teknis",
                value: "[Placeholder: Game Development, 3D Modeling Kendaraan, Web Development, Mikrokontroler Dasar]"
            },
            {
                label: "Bahasa",
                value: "[Placeholder: Bahasa Indonesia (Aktif), Bahasa Inggris (Dasar/Menengah)]"
            }
        ]
    },

    /* ---------------------------------------------------------------------
       5. ETALASE PROYEK
       --------------------------------------------------------------------- */
    projects: [
        {
            id: "proj-1",
            title: "ZIFZI Smart Matrix LED",
            category: "Hardware / IoT",
            status: "Prototipe",
            year: "2026",
            summary: "Inovasi modul lampu/matrix miniatur bus yang terintegrasi dengan kontrol nirkabel melalui koneksi Wi-Fi.",
            problem: "Masalah: Kebutuhan sistem kontrol pencahayaan miniatur kendaraan yang fleksibel.",
            solution: "Solusi: Integrasi mikrokontroler berbasis Wi-Fi dengan panel LED matrix.",
            techStack: ["ESP32 / Mikrokontroler", "LED Matrix", "Wi-Fi Control"],
            image: "",
            demoUrl: "",
            repoUrl: "",
            isPlaceholder: false
        },
        {
            id: "proj-2",
            title: "Sistem Manajemen ASRI RO",
            category: "Web & App",
            status: "Prototipe",
            year: "2025",
            summary: "Prototipe aplikasi berbasis web untuk pengelolaan operasional depot air minum isi ulang dengan dashboard admin.",
            problem: "Masalah: Pencatatan transaksi dan kupon pelanggan yang masih manual.",
            solution: "Solusi: Antarmuka web ringkas untuk pemesanan dan pencatatan digital.",
            techStack: ["HTML5", "CSS3", "JavaScript"],
            image: "",
            demoUrl: "",
            repoUrl: "",
            isPlaceholder: false
        },
        {
            id: "proj-3",
            title: "Lentera Jiwa",
            category: "Web & App",
            status: "Prototipe",
            year: "2025",
            summary: "Aplikasi web pendukung refleksi dan ketenangan mental dengan antarmuka sederhana dan ramah pengguna.",
            problem: "Masalah: Kebutuhan ruang refleksi digital yang ringan dan menenangkan.",
            solution: "Solusi: Halaman interaktif single-page dengan alur penggunaan intuitif.",
            techStack: ["HTML5", "CSS3", "JavaScript"],
            image: "",
            demoUrl: "",
            repoUrl: "",
            isPlaceholder: false
        },
        {
            id: "proj-4",
            title: "treasure chest",
            category: "Game & 3D",
            status: "Dalam Pengembangan",
            year: "2026",
            summary: "3d model kotak peti harta karun dengan tutup terbuka yang berisi koin emas.",
            problem: "Masalah: kebutuhan asset game.",
            solution: "Solusi: membuat asset utama dan pendukungnya seperti peti, kunci, dan koin",
            techStack: ["Blender 3d"],
            image: "RenderPeti.png",
            demoUrl: "",
            repoUrl: "PETI.blend",
            isPlaceholder: true
        },
        {
            id: "proj-5",
            title: "mystery morph",
            category: "Game & 3D",
            status: "Dalam Pengembangan",
            year: "2026",
            summary: "game platformer 2d sederhana.",
            problem: "Masalah: kebutuhan tugas sekolah untuk bekal skill dalam mengembangkan game platformer sederhana",
            solution: "Mekanisme Utama: game platformer 2d sederhana bergaya pixel art dengan kontrol yang ramah bagi pemain",
            techStack: ["Unity"],
            image: "",
            demoUrl: "https://zifzi.itch.io/mystery-morph",
            repoUrl: "",
            isPlaceholder: true
        }
    ],

    /* ---------------------------------------------------------------------
       6. ETALASE SERTIFIKAT
       --------------------------------------------------------------------- */
    certificates: [
        {
            id: "cert-1",
            title: "Training Public Speaking",
            issuer: "Galeri Bertumbuh",
            category: "Pelatihan",
            year: "2025",
            description: "Pelatihan Public Speaking untuk Upgrade Skill Komunikasi.",
            previewImage: "PublicSpeaking.png",
            credentialUrl: "",
            isPlaceholder: false
        },
        {
            id: "cert-2",
            title: "Program Paham AI",
            issuer: "Senopati Academi • Polri • Kemendikdasmen",
            category: "Kompetensi",
            year: "2026",
            description: "Literasi Kecerdasan Artifisial untuk Pelajar.",
            previewImage: "SENPAH-XA2UIB.png",
            credentialUrl: "https://senopatiacademy.id/verify",
            isPlaceholder: false
        }
    ],

    /* ---------------------------------------------------------------------
       7. ETALASE PRESTASI
       --------------------------------------------------------------------- */
    achievements: [
        {
            id: "ach-1",
            title: "[Placeholder Nama Ajang / Prestasi 1]",
            achievement: "[Placeholder Capaian / Peringkat]",
            category: "Kompetisi",
            issuer: "[Penyelenggara]",
            year: "[Tahun]",
            summary: "[Catatan singkat peran, karya, atau konteks pencapaian.]",
            proofUrl: "",
            isPlaceholder: true
        },
        {
            id: "ach-2",
            title: "[Placeholder Nama Prestasi Akademik / Karya 2]",
            achievement: "[Placeholder Capaian]",
            category: "Akademik",
            issuer: "[Instansi / Sekolah]",
            year: "[Tahun]",
            summary: "[Slot prestasi bongkar pasang: tambah atau hapus item kapan saja.]",
            proofUrl: "",
            isPlaceholder: true
        }
    ],

    /* ---------------------------------------------------------------------
       8. KANAL KONTAK LANGSUNG (DIRECT WA, GITHUB, INSTAGRAM)
       --------------------------------------------------------------------- */
    contacts: [
        {
            id: "wa",
            label: "WhatsApp / Telepon",
            value: "+62 858 3012 1694",
            url: "https://wa.me/6285830121694",
            icon: "fa-brands fa-whatsapp",
            isPlaceholder: false
        },
        {
            id: "github",
            label: "GitHub",
            value: "github.com/DeeSeR-Gank",
            url: "https://github.com/DeeSer-Gank",
            icon: "fa-brands fa-github",
            isPlaceholder: true
        },
        {
            id: "instagram",
            label: "Instagram",
            value: "@zifzi_",
            url: "https://instagram.com/zifzi_",
            icon: "fa-brands fa-instagram",
            isPlaceholder: false
        }
    ],

    /* ---------------------------------------------------------------------
       9. PENGATURAN PENGIRIMAN FORM KONTAK
       --------------------------------------------------------------------- */
    contactForm: {
        whatsappNumber: "6285830121694",
        endpointUrl: ""
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;

    const escapeHTML = (str) => {
        if (str === null || str === undefined) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    // =====================================================================
    // A. SCROLL REVEAL
    // =====================================================================
    function initScrollReveal() {
        const sections = document.querySelectorAll(".reveal-section");
        if (!("IntersectionObserver" in window)) {
            sections.forEach(s => s.classList.add("is-visible"));
            return;
        }
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(s => obs.observe(s));
    }

    // =====================================================================
    // 0. PRELOADER 0 -> 100
    // =====================================================================
    function initPreloader() {
        const overlay = document.getElementById("cyber-preloader");
        const countEl = document.getElementById("preloader-count");
        const fillEl = document.getElementById("preloader-fill");
        if (!overlay || !countEl || !fillEl) return;

        let progress = 0;
        const timer = setInterval(() => {
            progress += Math.floor(Math.random() * 16) + 9;
            if (progress >= 100) {
                progress = 100;
                countEl.textContent = "100";
                fillEl.style.width = "100%";
                clearInterval(timer);
                setTimeout(() => overlay.classList.add("is-hidden"), 180);
            } else {
                countEl.textContent = String(progress);
                fillEl.style.width = `${progress}%`;
            }
        }, 38);
    }

    // =====================================================================
    // 0B. FOTO PROFIL, BARCODE LANYARD, INTERAKSI LANYARD & TILT KARTU HERO
    // =====================================================================
    function syncSingleImageSlot(imgId, placeholderId, src) {
        const img = document.getElementById(imgId);
        const ph = document.getElementById(placeholderId);
        if (!(img instanceof HTMLImageElement)) return;

        if (src && src.trim() !== "") {
            img.onload = () => {
                img.hidden = false;
                if (ph) ph.hidden = true;
            };
            img.onerror = () => {
                img.hidden = true;
                if (ph) ph.hidden = false;
            };
            img.src = src.trim();
        } else {
            img.hidden = true;
            if (ph) ph.hidden = false;
        }
    }

    function syncProfileAssets(profile) {
        syncSingleImageSlot("hero-profile-img", "hero-photo-placeholder", profile.photoSrc);
        syncSingleImageSlot("lanyard-profile-img", "lanyard-photo-placeholder", profile.photoSrc);
        syncSingleImageSlot("lanyard-barcode-img", "lanyard-barcode-placeholder", profile.barcodeSrc);

        const lanyardNameEl = document.querySelector(".lanyard-name-title");
        const lanyardSubEl = document.querySelector(".lanyard-role-sub");
        if (lanyardNameEl && profile.lanyardName) {
            lanyardNameEl.textContent = profile.lanyardName;
        }
        if (lanyardSubEl && profile.lanyardSubtitle) {
            lanyardSubEl.textContent = profile.lanyardSubtitle;
        }

        const handleTextEl = document.getElementById("lanyard-ig-handle-text");
        if (handleTextEl && profile.instagramHandle) {
            handleTextEl.textContent = profile.instagramHandle;
        }

        const previewBtn = document.getElementById("lanyard-preview-barcode-btn");
        if (previewBtn instanceof HTMLButtonElement) {
            previewBtn.onclick = (e) => {
                e.stopPropagation();
                const hasBarcode = Boolean(profile.barcodeSrc && profile.barcodeSrc.trim() !== "");
                openDetailModal({
                    badge: `Barcode Pass · ${profile.instagramHandle || "@zifzi_"}`,
                    title: `Preview Barcode — ${profile.lanyardName || "FAUZI"}`,
                    bodyHTML: `
                        ${hasBarcode
                            ? `<div style="background:#ffffff;padding:16px;display:flex;justify-content:center;align-items:center;margin-bottom:14px;"><img src="${escapeHTML(profile.barcodeSrc)}" alt="Preview Barcode ${escapeHTML(profile.instagramHandle || "Zifzi")}" style="max-width:260px;max-height:260px;object-fit:contain;display:block;"></div>`
                            : `<div class="media-placeholder" style="margin-bottom:14px;"><i class="fa-solid fa-qrcode" aria-hidden="true"></i><span>[Slot Preview Barcode / QR Belum Diisi]</span><small>Atur di PORTFOLIO_CONFIG.profile.barcodeSrc</small></div>`
                        }
                        <p><strong>Handle:</strong> ${escapeHTML(profile.instagramHandle || "@zifzi_")}</p>
                        <p><strong>Identitas Lanyard:</strong> ${escapeHTML(profile.lanyardName || "FAUZI")} · ${escapeHTML(profile.lanyardSubtitle || "GAME DEV • 3D ART")}</p>
                        ${profile.instagramUrl
                            ? `<div class="modal-links"><a href="${escapeHTML(profile.instagramUrl)}" target="_blank" rel="noopener" class="btn btn-outline"><i class="fa-brands fa-instagram" aria-hidden="true"></i> Tautan Instagram</a></div>`
                            : ""
                        }
                    `
                });
            };
        }
    }

    function initDynamicLanyard() {
        const rig = document.getElementById("lanyard-rig");
        const strap = document.getElementById("lanyard-strap");
        const hook = document.getElementById("lanyard-hook");
        const cardInner = document.getElementById("lanyard-card");
        if (!(rig instanceof HTMLElement) || !(strap instanceof HTMLElement) ||
            !(cardInner instanceof HTMLElement)) return;

        let flipped = false;
        let isDragging = false;
        let draggedDistance = 0;
        let startX = 0;
        let startY = 0;
        let currentAngle = 0;

        const baseStrapLen = 58;

        function setStrapStretch(extraPx) {
            const clamped = Math.max(0, Math.min(90, extraPx));
            strap.style.setProperty("--strap-len", `${baseStrapLen + clamped}px`);
        }

        function flipCardWithSwing(dirSign) {
            flipped = !flipped;
            cardInner.classList.toggle("is-flipped", flipped);
            strap.classList.toggle("is-flipped", flipped);
            if (hook instanceof HTMLElement) {
                hook.classList.toggle("is-flipped", flipped);
            }

            const swingDeg = dirSign * 8;
            rig.style.animation = "none";
            rig.style.transform = `rotate(${swingDeg}deg)`;
            setStrapStretch(10);

            setTimeout(() => {
                rig.style.transform = "rotate(0deg)";
                setStrapStretch(0);
            }, 180);

            setTimeout(() => {
                if (!isDragging) {
                    rig.style.transform = "";
                    rig.style.animation = "";
                }
            }, 520);
        }

        rig.addEventListener("pointerdown", (e) => {
            if (e.target instanceof Element && e.target.closest("a, button")) return;
            isDragging = true;
            draggedDistance = 0;
            startX = e.clientX;
            startY = e.clientY;
            rig.classList.add("is-dragging");
            rig.style.animation = "none";
            rig.setPointerCapture(e.pointerId);
        });

        rig.addEventListener("pointermove", (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            draggedDistance = Math.hypot(dx, dy);

            const stretch = Math.max(0, dy * 0.65);
            setStrapStretch(stretch);

            currentAngle = Math.max(-18, Math.min(18, dx * 0.14));
            rig.style.transform = `translateY(${Math.max(0, Math.min(55, dy * 0.45))}px) rotate(${currentAngle}deg)`;
        });

        function finishDrag(e) {
            if (!isDragging) return;
            isDragging = false;
            rig.classList.remove("is-dragging");
            if (rig.hasPointerCapture(e.pointerId)) {
                rig.releasePointerCapture(e.pointerId);
            }

            if (draggedDistance >= 18) {
                const dirSign = currentAngle >= 0 ? -1 : 1;
                flipCardWithSwing(dirSign);
                return;
            }

            const reboundAngle = -currentAngle * 0.45;
            rig.style.transform = `translateY(0px) rotate(${reboundAngle}deg)`;
            setStrapStretch(0);

            setTimeout(() => {
                rig.style.transform = "";
                rig.style.animation = "";
            }, 340);
        }

        rig.addEventListener("pointerup", finishDrag);
        rig.addEventListener("pointercancel", finishDrag);
    }

    function initHeroCardTilt() {
        const card = document.getElementById("hero-tilt-card");
        if (!(card instanceof HTMLElement)) return;

        card.addEventListener("pointermove", (e) => {
            if (e.target instanceof Element && e.target.closest("button, a, [data-no-tilt='true']")) {
                card.style.transform = "rotateY(0deg) rotateX(0deg)";
                return;
            }
            const rect = card.getBoundingClientRect();
            const normX = (e.clientX - rect.left) / rect.width - 0.5;
            const normY = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `rotateY(${normX * 10}deg) rotateX(${-normY * 10}deg)`;
        });

        card.addEventListener("pointerleave", () => {
            card.style.transform = "rotateY(0deg) rotateX(0deg)";
        });
    }

    // =====================================================================
    // 0C. FITUR LIKE & PLAYER MUSIK (LINK YOUTUBE LANGSUNG + AUDIO + SYNTH)
    // =====================================================================
    function extractYouTubeId(rawUrl) {
        if (!rawUrl || typeof rawUrl !== "string") return "";
        const trimmed = rawUrl.trim();
        if (!trimmed) return "";

        if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

        try {
            const parsed = new URL(trimmed);
            const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

            if (host === "youtu.be") {
                const id = parsed.pathname.split("/").filter(Boolean)[0] || "";
                return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : "";
            }

            if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
                const vParam = parsed.searchParams.get("v");
                if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

                const parts = parsed.pathname.split("/").filter(Boolean);
                const markerIndex = parts.findIndex(p => ["embed", "shorts", "live", "v", "watch"].includes(p));
                if (markerIndex !== -1 && parts[markerIndex + 1]) {
                    const candidate = parts[markerIndex + 1].split("?")[0];
                    if (/^[a-zA-Z0-9_-]{11}$/.test(candidate)) return candidate;
                }
            }
        } catch (_) {
            const match = trimmed.match(/(?:v=|\/|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
            return match ? match[1] : "";
        }
        return "";
    }

    function initAuraLysCardWidgets() {
        const likeBtn = document.getElementById("card-like-btn");
        const likeIcon = document.getElementById("card-like-icon");
        const likeCountEl = document.getElementById("card-like-count");

        const baseLikes = Number(PORTFOLIO_CONFIG.music?.initialLikes) || 0;
        let isLiked = localStorage.getItem("zifzi_card_liked_v1") === "true";

        function syncLikeUI() {
            const total = baseLikes + (isLiked ? 1 : 0);
            if (likeCountEl) likeCountEl.textContent = String(total);
            if (likeBtn instanceof HTMLButtonElement) {
                likeBtn.classList.toggle("is-liked", isLiked);
                likeBtn.setAttribute("aria-pressed", String(isLiked));
            }
            if (likeIcon) {
                likeIcon.className = isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart";
            }
        }

        syncLikeUI();

        if (likeBtn instanceof HTMLButtonElement) {
            likeBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                isLiked = !isLiked;
                localStorage.setItem("zifzi_card_liked_v1", String(isLiked));
                syncLikeUI();
            });
        }

        const playlist = Array.isArray(PORTFOLIO_CONFIG.music?.playlist) && PORTFOLIO_CONFIG.music.playlist.length > 0
            ? PORTFOLIO_CONFIG.music.playlist
            : [{ title: "[Placeholder Lagu]", artist: "[Placeholder Artis]", youtubeUrl: "", audioUrl: "", synthNotes: [220, 277.18, 329.63, 440] }];

        const seekStep = Number(PORTFOLIO_CONFIG.music?.seekStepSeconds) || 10;
        let trackIndex = 0;
        let isPlaying = false;
        let activeMode = "synth";
        let synthTimer = null;
        let synthElapsedSec = 0;
        let audioCtx = null;
        const htmlAudio = new Audio();
        htmlAudio.loop = true;

        let ytPlayer = null;
        let ytPlayerReady = false;
        let ytApiReady = false;
        let pendingYtAction = null;

        const titleEl = document.getElementById("card-song-title");
        const artistEl = document.getElementById("card-song-artist");
        const playBtn = document.getElementById("card-play-btn");
        const playIcon = document.getElementById("card-play-icon");
        const playLabel = document.getElementById("card-play-label");
        const prevBtn = document.getElementById("card-prev-btn");
        const nextBtn = document.getElementById("card-next-btn");
        const statusDot = document.getElementById("card-music-status");

        function stopSynthLoop() {
            if (synthTimer !== null) {
                clearInterval(synthTimer);
                synthTimer = null;
            }
        }

        function playSynthStep(notes) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === "suspended") {
                audioCtx.resume().catch(() => {});
            }

            const freq = notes[Math.floor(Math.random() * notes.length)] || 220;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.035, audioCtx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.48);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.5);
        }

        function startSynthLoop(notes) {
            activeMode = "synth";
            stopSynthLoop();
            playSynthStep(notes);
            synthTimer = setInterval(() => {
                synthElapsedSec += 0.65;
                playSynthStep(notes);
            }, 650);
        }

        function formatSec(sec) {
            const safe = Math.max(0, Math.floor(sec));
            const m = Math.floor(safe / 60);
            const s = safe % 60;
            return `${m}:${String(s).padStart(2, "0")}`;
        }

        function updateTrackUI() {
            const current = playlist[trackIndex] || playlist[0];
            if (titleEl) titleEl.textContent = current.title || "[Placeholder Judul Lagu]";
            if (artistEl) artistEl.textContent = current.artist || "[Placeholder Artis]";

            if (prevBtn instanceof HTMLButtonElement && nextBtn instanceof HTMLButtonElement) {
                if (playlist.length === 1) {
                    prevBtn.title = `Mundur ${seekStep}s`;
                    nextBtn.title = `Maju ${seekStep}s`;
                } else {
                    prevBtn.title = "Lagu Sebelumnya";
                    nextBtn.title = "Lagu Berikutnya";
                }
            }
        }

        function syncPlayUI() {
            if (playBtn instanceof HTMLButtonElement) {
                playBtn.classList.toggle("is-playing", isPlaying);
                playBtn.setAttribute("aria-pressed", String(isPlaying));
            }
            if (playIcon) {
                playIcon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
            }
            if (playLabel) {
                playLabel.textContent = isPlaying ? "Pause" : "Play";
            }
            if (statusDot) {
                if (!isPlaying) {
                    statusDot.textContent = "● READY";
                } else if (activeMode === "yt") {
                    statusDot.textContent = "● YT LIVE";
                } else if (activeMode === "audio") {
                    statusDot.textContent = "● PLAYING";
                } else {
                    statusDot.textContent = "● SYNTH";
                }
            }
        }

        function applyYtVolumeAndPlay(videoId) {
            if (!ytPlayer || !ytPlayerReady) return;
            try {
                if (typeof ytPlayer.unMute === "function") ytPlayer.unMute();
                if (typeof ytPlayer.setVolume === "function") ytPlayer.setVolume(100);
                if (videoId && typeof ytPlayer.loadVideoById === "function") {
                    ytPlayer.loadVideoById(videoId);
                }
                if (typeof ytPlayer.playVideo === "function") {
                    ytPlayer.playVideo();
                }
            } catch (_) {}
        }

        function createYouTubePlayerIfNeeded() {
            if (!ytApiReady || ytPlayer || !document.getElementById("yt-music-player-host")) return;
            const initialVid = pendingYtAction?.videoId || extractYouTubeId(playlist[trackIndex]?.youtubeUrl || playlist[trackIndex]?.audioUrl || "");
            const originVal = window.location.origin && window.location.origin.startsWith("http")
                ? window.location.origin
                : undefined;

            ytPlayer = new window.YT.Player("yt-music-player-host", {
                height: "90",
                width: "160",
                videoId: initialVid || undefined,
                playerVars: {
                    autoplay: 0,
                    controls: 0,
                    rel: 0,
                    playsinline: 1,
                    ...(originVal ? { origin: originVal } : {})
                },
                events: {
                    onReady: () => {
                        ytPlayerReady = true;
                        if (pendingYtAction) {
                            const act = pendingYtAction;
                            pendingYtAction = null;
                            if (act.type === "play") {
                                applyYtVolumeAndPlay(act.videoId);
                            }
                        }
                    },
                    onStateChange: (event) => {
                        if (!window.YT || !window.YT.PlayerState) return;
                        if (event.data === window.YT.PlayerState.PLAYING) {
                            stopSynthLoop();
                            isPlaying = true;
                            activeMode = "yt";
                            syncPlayUI();
                        } else if (event.data === window.YT.PlayerState.PAUSED) {
                            if (activeMode === "yt") {
                                isPlaying = false;
                                syncPlayUI();
                            }
                        } else if (event.data === window.YT.PlayerState.ENDED) {
                            if (playlist.length > 1) {
                                trackIndex = (trackIndex + 1) % playlist.length;
                                updateTrackUI();
                                startPlayback();
                            } else if (ytPlayer && typeof ytPlayer.seekTo === "function") {
                                ytPlayer.seekTo(0, true);
                                ytPlayer.playVideo();
                            }
                        }
                    },
                    onError: () => {
                        const current = playlist[trackIndex] || playlist[0];
                        if (statusDot) statusDot.textContent = "● YT ERR";
                        startSynthLoop(current.synthNotes || [220, 277.18, 329.63, 440]);
                        isPlaying = true;
                        syncPlayUI();
                    }
                }
            });
        }

        function ensureYouTubeAPI() {
            if (window.YT && typeof window.YT.Player === "function") {
                ytApiReady = true;
                createYouTubePlayerIfNeeded();
                return;
            }
            if (!document.getElementById("youtube-iframe-api-script")) {
                const tag = document.createElement("script");
                tag.id = "youtube-iframe-api-script";
                tag.src = "https://www.youtube.com/iframe_api";
                tag.onerror = () => {
                    const current = playlist[trackIndex] || playlist[0];
                    if (statusDot) statusDot.textContent = "● NO YT API";
                    isPlaying = true;
                    startSynthLoop(current.synthNotes || [220, 277.18, 329.63, 440]);
                    syncPlayUI();
                };
                document.head.appendChild(tag);
            }
            const prevReady = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => {
                if (typeof prevReady === "function") prevReady();
                ytApiReady = true;
                createYouTubePlayerIfNeeded();
            };
        }

        function startPlayback() {
            const current = playlist[trackIndex] || playlist[0];
            const ytId = extractYouTubeId(current.youtubeUrl || current.audioUrl || "");

            stopSynthLoop();
            htmlAudio.pause();
            if (ytPlayer && ytPlayerReady && typeof ytPlayer.pauseVideo === "function" && !ytId) {
                ytPlayer.pauseVideo();
            }

            if (ytId) {
                activeMode = "yt";
                isPlaying = true;
                syncPlayUI();
                if (statusDot) statusDot.textContent = "● YT LOAD";
                ensureYouTubeAPI();

                if (ytPlayer && ytPlayerReady) {
                    applyYtVolumeAndPlay(ytId);
                } else {
                    pendingYtAction = { type: "play", videoId: ytId };
                }
                return;
            }

            if (current.audioUrl && current.audioUrl.trim() !== "") {
                activeMode = "audio";
                htmlAudio.src = current.audioUrl.trim();
                htmlAudio.play().then(() => {
                    isPlaying = true;
                    syncPlayUI();
                }).catch(() => {
                    isPlaying = true;
                    startSynthLoop(current.synthNotes || [220, 277.18, 329.63, 440]);
                    syncPlayUI();
                });
                return;
            }

            isPlaying = true;
            startSynthLoop(current.synthNotes || [220, 277.18, 329.63, 440]);
            syncPlayUI();
        }

        function pausePlayback() {
            isPlaying = false;
            stopSynthLoop();
            htmlAudio.pause();
            if (ytPlayer && ytPlayerReady && typeof ytPlayer.pauseVideo === "function") {
                ytPlayer.pauseVideo();
            }
            syncPlayUI();
        }

        function seekDuration(deltaSec) {
            const current = playlist[trackIndex] || playlist[0];
            const ytId = extractYouTubeId(current.youtubeUrl || current.audioUrl || "");

            if (ytId && ytPlayer && ytPlayerReady && typeof ytPlayer.getCurrentTime === "function" && typeof ytPlayer.seekTo === "function") {
                const nowSec = ytPlayer.getCurrentTime() || 0;
                const nextSec = Math.max(0, nowSec + deltaSec);
                ytPlayer.seekTo(nextSec, true);
                if (statusDot) statusDot.textContent = `● YT ${formatSec(nextSec)}`;
                return;
            }

            if (current.audioUrl && current.audioUrl.trim() !== "" && !Number.isNaN(htmlAudio.duration)) {
                htmlAudio.currentTime = Math.max(0, Math.min(htmlAudio.duration || Infinity, htmlAudio.currentTime + deltaSec));
                if (statusDot) statusDot.textContent = `● ${formatSec(htmlAudio.currentTime)}`;
            } else {
                synthElapsedSec = Math.max(0, synthElapsedSec + deltaSec);
                if (statusDot) statusDot.textContent = `● ${formatSec(synthElapsedSec)}`;
            }
        }

        updateTrackUI();
        syncPlayUI();

        if (playBtn instanceof HTMLButtonElement) {
            playBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (isPlaying) pausePlayback();
                else startPlayback();
            });
        }

        if (prevBtn instanceof HTMLButtonElement) {
            prevBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (playlist.length <= 1) {
                    seekDuration(-seekStep);
                } else {
                    trackIndex = (trackIndex - 1 + playlist.length) % playlist.length;
                    synthElapsedSec = 0;
                    updateTrackUI();
                    if (isPlaying) startPlayback();
                }
            });
        }

        if (nextBtn instanceof HTMLButtonElement) {
            nextBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (playlist.length <= 1) {
                    seekDuration(seekStep);
                } else {
                    trackIndex = (trackIndex + 1) % playlist.length;
                    synthElapsedSec = 0;
                    updateTrackUI();
                    if (isPlaying) startPlayback();
                }
            });
        }
    }

    // =====================================================================
    // 1. RENDER PROFIL & PETA SKILL
    // =====================================================================
    function renderProfile() {
        const p = PORTFOLIO_CONFIG.profile;
        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el && text !== undefined) el.textContent = text;
        };

        setText("hero-brand", p.brand);
        setText("hero-title", p.fullName);
        setText("hero-tagline", p.tagline);
        setText("card-top-brand", p.cardTopBrand || "Zifzi");
        setText("card-display-name", p.cardDisplayName || "Fauzi");
        setText("profile-greeting", p.greeting);
        setText("bio-fullname", p.fullName);
        setText("bio-nickname", p.nickname);
        setText("bio-education", p.education);
        setText("bio-location", p.location);
        setText("bio-role", p.role);
        setText("bio-status", p.status);

        const bioEl = document.getElementById("profile-bio");
        if (bioEl) bioEl.innerHTML = `<p>${escapeHTML(p.bio)}</p>`;

        syncProfileAssets(p);

        const skillsContainer = document.getElementById("skills-container");
        if (skillsContainer) {
            skillsContainer.innerHTML = PORTFOLIO_CONFIG.skills.map(group => `
                <article class="skill-group-card">
                    <h4>${escapeHTML(group.category)}</h4>
                    <ul>
                        ${group.items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
                    </ul>
                </article>
            `).join("");
        }
    }

    // =====================================================================
    // 2. RENDER CV & CETAK PDF
    // =====================================================================
    function renderCV() {
        const cv = PORTFOLIO_CONFIG.cv;
        const p = PORTFOLIO_CONFIG.profile;

        const nameEl = document.getElementById("cv-name");
        const headEl = document.getElementById("cv-headline");
        const contactEl = document.getElementById("cv-contact-line");
        const sumEl = document.getElementById("cv-summary-text");

        if (nameEl) nameEl.textContent = p.fullName;
        if (headEl) headEl.textContent = cv.headline;
        if (contactEl) contactEl.textContent = cv.contactLine;
        if (sumEl) sumEl.textContent = cv.summary;

        const eduList = document.getElementById("cv-education-list");
        if (eduList) {
            eduList.innerHTML = cv.education.map(edu => `
                <li class="cv-entry">
                    <div class="cv-entry-head">
                        <strong>${escapeHTML(edu.institution)}</strong>
                        <span class="cv-period">${escapeHTML(edu.period)}</span>
                    </div>
                    <p class="cv-role">${escapeHTML(edu.major)}</p>
                    ${edu.note ? `<p class="cv-note">${escapeHTML(edu.note)}</p>` : ""}
                </li>
            `).join("");
        }

        const expList = document.getElementById("cv-experience-list");
        if (expList) {
            expList.innerHTML = cv.experiences.map(exp => `
                <li class="cv-entry ${exp.isPlaceholder ? "is-placeholder" : ""}">
                    <div class="cv-entry-head">
                        <strong>${escapeHTML(exp.title)}</strong>
                        <span class="cv-period">${escapeHTML(exp.period)}</span>
                    </div>
                    ${exp.note ? `<p class="cv-note">${escapeHTML(exp.note)}</p>` : ""}
                </li>
            `).join("");
        }

        const projList = document.getElementById("cv-projects-list");
        if (projList) {
            projList.innerHTML = PORTFOLIO_CONFIG.projects.map(proj => `
                <li class="cv-entry ${proj.isPlaceholder ? "is-placeholder" : ""}">
                    <div class="cv-entry-head">
                        <strong>${escapeHTML(proj.title)}</strong>
                        <span class="cv-period">${escapeHTML(proj.status)} · ${escapeHTML(proj.year)}</span>
                    </div>
                    <p class="cv-note">${escapeHTML(proj.summary)}</p>
                </li>
            `).join("");
        }

        const skillsList = document.getElementById("cv-skills-list");
        if (skillsList) {
            skillsList.innerHTML = cv.skillsSummary.map(s => `
                <li><strong>${escapeHTML(s.label)}:</strong> ${escapeHTML(s.value)}</li>
            `).join("");
        }

        const printBtn = document.getElementById("btn-print-cv");
        if (printBtn) {
            printBtn.addEventListener("click", () => window.print());
        }
    }

    // =====================================================================
    // 3. MODAL DETAIL UNIVERSAL
    // =====================================================================
    const modal = document.getElementById("detail-modal");
    const modalBadge = document.getElementById("modal-badge");
    const modalTitle = document.getElementById("modal-title");
    const modalBody = document.getElementById("modal-body");
    const modalClose = document.getElementById("modal-close");

    function openDetailModal({ badge, title, bodyHTML }) {
        if (!(modal instanceof HTMLDialogElement)) return;
        if (modalBadge) modalBadge.textContent = badge || "Detail";
        if (modalTitle) modalTitle.textContent = title || "Informasi";
        if (modalBody) modalBody.innerHTML = bodyHTML || "";

        if (typeof modal.showModal === "function") {
            modal.showModal();
        } else {
            modal.setAttribute("open", "");
        }
    }

    function closeDetailModal() {
        if (!(modal instanceof HTMLDialogElement)) return;
        if (typeof modal.close === "function") {
            modal.close();
        } else {
            modal.removeAttribute("open");
        }
    }

    if (modalClose) modalClose.addEventListener("click", closeDetailModal);
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeDetailModal();
        });
    }

    // =====================================================================
    // 4. ETALASE PROYEK
    // =====================================================================
    let projectFilterCategory = "all";
    let projectFilterStatus = "all";
    let projectSearchQuery = "";
    let currentTranslation = 0;

    function initProjectControls() {
        const catContainer = document.getElementById("project-category-filters");
        const statusContainer = document.getElementById("project-status-filters");
        const searchInput = document.getElementById("project-search");

        const categories = [...new Set(PORTFOLIO_CONFIG.projects.map(p => p.category).filter(Boolean))];
        const statuses = [...new Set(PORTFOLIO_CONFIG.projects.map(p => p.status).filter(Boolean))];

        if (catContainer) {
            catContainer.innerHTML = `<button type="button" class="filter-btn active" data-filter-category="all">Semua Kategori</button>` +
                categories.map(cat => `<button type="button" class="filter-btn" data-filter-category="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`).join("");

            catContainer.addEventListener("click", (e) => {
                const target = e.target;
                const btn = target instanceof Element ? target.closest("[data-filter-category]") : null;
                if (!(btn instanceof HTMLElement)) return;
                projectFilterCategory = btn.dataset.filterCategory || "all";
                catContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderProjects();
            });
        }

        if (statusContainer) {
            statusContainer.innerHTML = `<button type="button" class="filter-btn active" data-filter-status="all">Semua Status</button>` +
                statuses.map(st => `<button type="button" class="filter-btn" data-filter-status="${escapeHTML(st)}">${escapeHTML(st)}</button>`).join("");

            statusContainer.addEventListener("click", (e) => {
                const target = e.target;
                const btn = target instanceof Element ? target.closest("[data-filter-status]") : null;
                if (!(btn instanceof HTMLElement)) return;
                projectFilterStatus = btn.dataset.filterStatus || "all";
                statusContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderProjects();
            });
        }

        if (searchInput instanceof HTMLInputElement) {
            searchInput.addEventListener("input", (e) => {
                projectSearchQuery = e.target.value.trim().toLowerCase();
                renderProjects();
            });
        }
    }

    function renderProjects() {
        const container = document.getElementById("projects-container");
        const emptyEl = document.getElementById("projects-empty");
        if (!container) return;

        currentTranslation = 0;
        container.style.transform = "translateX(0px)";

        const filtered = PORTFOLIO_CONFIG.projects.filter(proj => {
            const matchCat = projectFilterCategory === "all" || proj.category === projectFilterCategory;
            const matchStatus = projectFilterStatus === "all" || proj.status === projectFilterStatus;
            const haystack = `${proj.title} ${proj.summary} ${proj.category} ${proj.status} ${(proj.techStack || []).join(" ")}`.toLowerCase();
            const matchSearch = !projectSearchQuery || haystack.includes(projectSearchQuery);
            return matchCat && matchStatus && matchSearch;
        });

        if (filtered.length === 0) {
            container.innerHTML = "";
            if (emptyEl) emptyEl.hidden = false;
            return;
        }

        if (emptyEl) emptyEl.hidden = true;

        container.innerHTML = filtered.map(proj => `
            <article class="proyek-item">
                <div class="card-meta">
                    <span class="badge-category">${escapeHTML(proj.category)}</span>
                    <span class="badge-status">${escapeHTML(proj.status)}</span>
                </div>
                <h3>${escapeHTML(proj.title)}</h3>
                <p>${escapeHTML(proj.summary)}</p>
                ${proj.image
                    ? `<img class="lazy" data-src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}">`
                    : `<div class="media-placeholder"><i class="fa-solid fa-cube" aria-hidden="true"></i><span>[Placeholder Thumbnail Proyek]</span></div>`
                }
                <div class="card-tags">
                    ${(proj.techStack || []).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join("")}
                </div>
                <div class="card-actions">
                    <button type="button" class="btn btn-outline" data-project-detail="${escapeHTML(proj.id)}">Lihat Detail</button>
                </div>
            </article>
        `).join("");

        initLazyImages();
    }

    document.addEventListener("click", (e) => {
        const target = e.target;
        const btn = target instanceof Element ? target.closest("[data-project-detail]") : null;
        if (!(btn instanceof HTMLElement)) return;
        const proj = PORTFOLIO_CONFIG.projects.find(p => p.id === btn.dataset.projectDetail);
        if (!proj) return;

        openDetailModal({
            badge: `${proj.category} · ${proj.status}`,
            title: proj.title,
            bodyHTML: `
                ${proj.image
                    ? `<img src="${escapeHTML(proj.image)}" alt="${escapeHTML(proj.title)}" style="width:100%;max-height:250px;object-fit:cover;margin-bottom:14px;">`
                    : `<div class="media-placeholder" style="margin-bottom:14px;"><span>[Slot Media / Screenshot Proyek]</span></div>`
                }
                <p><strong>Tahun / Periode:</strong> ${escapeHTML(proj.year)}</p>
                <p><strong>Ringkasan:</strong> ${escapeHTML(proj.summary)}</p>
                <p><strong>Latar Belakang / Masalah:</strong> ${escapeHTML(proj.problem)}</p>
                <p><strong>Solusi & Pendekatan:</strong> ${escapeHTML(proj.solution)}</p>
                <p><strong>Teknologi / Alat:</strong> ${(proj.techStack || []).map(escapeHTML).join(", ")}</p>
                <div class="modal-links">
                    ${proj.demoUrl ? `<a href="${escapeHTML(proj.demoUrl)}" target="_blank" rel="noopener" class="btn btn-primary">Buka Demo</a>` : `<span class="slot-note">[Slot Tautan Demo — Belum Diisi]</span>`}
                    ${proj.repoUrl ? `<a href="${escapeHTML(proj.repoUrl)}" target="_blank" rel="noopener" class="btn btn-outline">Buka Repositori</a>` : `<span class="slot-note">[Slot Repositori — Belum Diisi]</span>`}
                </div>
            `
        });
    });

    // =====================================================================
    // 5. ETALASE SERTIFIKAT
    // =====================================================================
    let certFilterCategory = "all";
    let certSearchQuery = "";

    function initCertificateControls() {
        const catContainer = document.getElementById("certificate-category-filters");
        const searchInput = document.getElementById("certificate-search");
        const categories = [...new Set(PORTFOLIO_CONFIG.certificates.map(c => c.category).filter(Boolean))];

        if (catContainer) {
            catContainer.innerHTML = `<button type="button" class="filter-btn active" data-filter-cert="all">Semua Jenis</button>` +
                categories.map(cat => `<button type="button" class="filter-btn" data-filter-cert="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`).join("");

            catContainer.addEventListener("click", (e) => {
                const target = e.target;
                const btn = target instanceof Element ? target.closest("[data-filter-cert]") : null;
                if (!(btn instanceof HTMLElement)) return;
                certFilterCategory = btn.dataset.filterCert || "all";
                catContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderCertificates();
            });
        }

        if (searchInput instanceof HTMLInputElement) {
            searchInput.addEventListener("input", (e) => {
                certSearchQuery = e.target.value.trim().toLowerCase();
                renderCertificates();
            });
        }
    }

    function renderCertificates() {
        const container = document.getElementById("certificates-container");
        const emptyEl = document.getElementById("certificates-empty");
        if (!container) return;

        const filtered = PORTFOLIO_CONFIG.certificates.filter(cert => {
            const matchCat = certFilterCategory === "all" || cert.category === certFilterCategory;
            const haystack = `${cert.title} ${cert.issuer} ${cert.category} ${cert.year} ${cert.description}`.toLowerCase();
            const matchSearch = !certSearchQuery || haystack.includes(certSearchQuery);
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            container.innerHTML = "";
            if (emptyEl) emptyEl.hidden = false;
            return;
        }

        if (emptyEl) emptyEl.hidden = true;

        container.innerHTML = filtered.map(cert => `
            <article class="vault-card">
                ${cert.previewImage
                    ? `<img class="lazy" data-src="${escapeHTML(cert.previewImage)}" alt="${escapeHTML(cert.title)}">`
                    : `<div class="media-placeholder"><i class="fa-solid fa-certificate" aria-hidden="true"></i><span>[Placeholder Preview Sertifikat]</span></div>`
                }
                <div class="card-meta">
                    <span class="badge-category">${escapeHTML(cert.category)}</span>
                    <span class="badge-year">${escapeHTML(cert.year)}</span>
                </div>
                <h3>${escapeHTML(cert.title)}</h3>
                <p class="card-issuer">${escapeHTML(cert.issuer)}</p>
                <p class="card-desc">${escapeHTML(cert.description)}</p>
                <div class="card-actions">
                    <button type="button" class="btn btn-outline" data-cert-detail="${escapeHTML(cert.id)}">Pratinjau / Detail</button>
                </div>
            </article>
        `).join("");

        initLazyImages();
    }

    document.addEventListener("click", (e) => {
        const target = e.target;
        const btn = target instanceof Element ? target.closest("[data-cert-detail]") : null;
        if (!(btn instanceof HTMLElement)) return;
        const cert = PORTFOLIO_CONFIG.certificates.find(c => c.id === btn.dataset.certDetail);
        if (!cert) return;

        openDetailModal({
            badge: `Sertifikat · ${cert.category}`,
            title: cert.title,
            bodyHTML: `
                ${cert.previewImage
                    ? `<img src="${escapeHTML(cert.previewImage)}" alt="${escapeHTML(cert.title)}" style="width:100%;max-height:300px;object-fit:contain;margin-bottom:14px;">`
                    : `<div class="media-placeholder" style="margin-bottom:14px;"><span>[Slot Gambar / Scan Sertifikat Belum Dipasang]</span></div>`
                }
                <p><strong>Penyelenggara:</strong> ${escapeHTML(cert.issuer)}</p>
                <p><strong>Tahun:</strong> ${escapeHTML(cert.year)}</p>
                <p><strong>Kompetensi / Deskripsi:</strong> ${escapeHTML(cert.description)}</p>
                <div class="modal-links">
                    ${cert.credentialUrl ? `<a href="${escapeHTML(cert.credentialUrl)}" target="_blank" rel="noopener" class="btn btn-primary">Verifikasi Kredensial</a>` : `<span class="slot-note">[Slot Tautan Verifikasi — Opsional]</span>`}
                </div>
            `
        });
    });

    // =====================================================================
    // 6. ETALASE PRESTASI
    // =====================================================================
    let achFilterCategory = "all";
    let achSearchQuery = "";

    function initAchievementControls() {
        const catContainer = document.getElementById("achievement-category-filters");
        const searchInput = document.getElementById("achievement-search");
        const categories = [...new Set(PORTFOLIO_CONFIG.achievements.map(a => a.category).filter(Boolean))];

        if (catContainer) {
            catContainer.innerHTML = `<button type="button" class="filter-btn active" data-filter-ach="all">Semua Kategori</button>` +
                categories.map(cat => `<button type="button" class="filter-btn" data-filter-ach="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`).join("");

            catContainer.addEventListener("click", (e) => {
                const target = e.target;
                const btn = target instanceof Element ? target.closest("[data-filter-ach]") : null;
                if (!(btn instanceof HTMLElement)) return;
                achFilterCategory = btn.dataset.filterAch || "all";
                catContainer.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderAchievements();
            });
        }

        if (searchInput instanceof HTMLInputElement) {
            searchInput.addEventListener("input", (e) => {
                achSearchQuery = e.target.value.trim().toLowerCase();
                renderAchievements();
            });
        }
    }

    function renderAchievements() {
        const container = document.getElementById("achievements-container");
        const emptyEl = document.getElementById("achievements-empty");
        if (!container) return;

        const filtered = PORTFOLIO_CONFIG.achievements.filter(ach => {
            const matchCat = achFilterCategory === "all" || ach.category === achFilterCategory;
            const haystack = `${ach.title} ${ach.achievement} ${ach.issuer} ${ach.year} ${ach.summary}`.toLowerCase();
            const matchSearch = !achSearchQuery || haystack.includes(achSearchQuery);
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            container.innerHTML = "";
            if (emptyEl) emptyEl.hidden = false;
            return;
        }

        if (emptyEl) emptyEl.hidden = true;

        container.innerHTML = filtered.map(ach => `
            <article class="vault-card">
                <div class="card-meta">
                    <span class="badge-status">${escapeHTML(ach.achievement)}</span>
                    <span class="badge-year">${escapeHTML(ach.year)}</span>
                </div>
                <h3>${escapeHTML(ach.title)}</h3>
                <p class="card-issuer">${escapeHTML(ach.issuer)}</p>
                <p class="card-desc">${escapeHTML(ach.summary)}</p>
                <div class="card-actions">
                    <button type="button" class="btn btn-outline" data-ach-detail="${escapeHTML(ach.id)}">Detail Capaian</button>
                </div>
            </article>
        `).join("");
    }

    document.addEventListener("click", (e) => {
        const target = e.target;
        const btn = target instanceof Element ? target.closest("[data-ach-detail]") : null;
        if (!(btn instanceof HTMLElement)) return;
        const ach = PORTFOLIO_CONFIG.achievements.find(a => a.id === btn.dataset.achDetail);
        if (!ach) return;

        openDetailModal({
            badge: `Prestasi · ${ach.category}`,
            title: ach.title,
            bodyHTML: `
                <p><strong>Capaian / Peringkat:</strong> ${escapeHTML(ach.achievement)}</p>
                <p><strong>Penyelenggara:</strong> ${escapeHTML(ach.issuer)}</p>
                <p><strong>Tahun:</strong> ${escapeHTML(ach.year)}</p>
                <p><strong>Ringkasan:</strong> ${escapeHTML(ach.summary)}</p>
                <div class="modal-links">
                    ${ach.proofUrl ? `<a href="${escapeHTML(ach.proofUrl)}" target="_blank" rel="noopener" class="btn btn-primary">Lihat Bukti / Dokumentasi</a>` : `<span class="slot-note">[Slot Tautan Bukti — Opsional]</span>`}
                </div>
            `
        });
    });

    // =====================================================================
    // 7. KONTAK LANGSUNG (WA / GITHUB / IG) & SISTEM PENGIRIMAN FORM
    // =====================================================================
    function renderContacts() {
        const container = document.getElementById("contact-channels-container");
        if (!container) return;

        container.innerHTML = PORTFOLIO_CONFIG.contacts.map(c => {
            const hrefVal = c.url || "#kontak";
            const isExternal = hrefVal.startsWith("http") || hrefVal.startsWith("mailto:") || hrefVal.startsWith("tel:");
            return `
                <a class="contact-link-card"
                   href="${escapeHTML(hrefVal)}"
                   ${isExternal ? 'target="_blank" rel="noopener"' : ""}>
                    <div class="contact-link-main">
                        <i class="${escapeHTML(c.icon)}" aria-hidden="true"></i>
                        <div>
                            <strong>${escapeHTML(c.label)}</strong>
                            <span>${escapeHTML(c.value)}</span>
                        </div>
                    </div>
                    <i class="fa-solid fa-arrow-up-right-from-square contact-go-icon" aria-hidden="true"></i>
                </a>
            `;
        }).join("");
    }

    function saveMessageToLocalInbox(entry) {
        try {
            const raw = localStorage.getItem("zifzi_contact_inbox_v1");
            const list = raw ? JSON.parse(raw) : [];
            list.unshift(entry);
            localStorage.setItem("zifzi_contact_inbox_v1", JSON.stringify(list.slice(0, 30)));
        } catch (_) {
            // Abaikan jika storage penuh atau diblokir
        }
    }

    const contactForm = document.getElementById("contact-form");
    const contactFeedbackBox = document.getElementById("contact-feedback-box");
    const contactFeedback = document.getElementById("contact-feedback");

    if (contactForm instanceof HTMLFormElement) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const nameEl = document.getElementById("sender-name");
            const contactEl = document.getElementById("sender-contact");
            const topicEl = document.getElementById("sender-topic");
            const msgEl = document.getElementById("sender-message");

            const name = nameEl instanceof HTMLInputElement ? nameEl.value.trim() : "";
            const contact = contactEl instanceof HTMLInputElement ? contactEl.value.trim() : "";
            const topic = topicEl instanceof HTMLSelectElement ? topicEl.value : "";
            const message = msgEl instanceof HTMLTextAreaElement ? msgEl.value.trim() : "";

            if (!name || !contact || !message) {
                if (contactFeedbackBox && contactFeedback) {
                    contactFeedbackBox.hidden = false;
                    contactFeedback.textContent = "Mohon lengkapi Nama, Kontak/Email, dan Isi Pesan terlebih dahulu.";
                }
                return;
            }

            const payload = {
                name,
                contact,
                topic,
                message,
                sentAt: new Date().toISOString()
            };
            saveMessageToLocalInbox(payload);

            const endpointUrl = (PORTFOLIO_CONFIG.contactForm?.endpointUrl || "").trim();
            const waNumber = (PORTFOLIO_CONFIG.contactForm?.whatsappNumber || "").replace(/\D/g, "");

            if (endpointUrl) {
                try {
                    const res = await fetch(endpointUrl, {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Accept": "application/json" },
                        body: JSON.stringify(payload)
                    });
                    if (contactFeedbackBox && contactFeedback) {
                        contactFeedbackBox.hidden = false;
                        contactFeedback.textContent = res.ok
                            ? `Pesan dari ${name} berhasil dikirim ke endpoint & dicatat di riwayat lokal.`
                            : `Pesan dicatat di riwayat lokal, namun endpoint mengembalikan status ${res.status}.`;
                    }
                    contactForm.reset();
                    return;
                } catch (_) {
                    // Fallback ke WhatsApp jika endpoint belum aktif / jaringan lokal
                }
            }

            const formattedText = [
                `Halo Fauzi (Zifzi), ada pesan dari portofolio:`,
                `• Nama: ${name}`,
                `• Kontak/Email: ${contact}`,
                `• Keperluan: ${topic}`,
                `• Pesan: ${message}`
            ].join("\n");

            if (waNumber) {
                const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(formattedText)}`;
                if (contactFeedbackBox && contactFeedback) {
                    contactFeedbackBox.hidden = false;
                    contactFeedback.textContent = `Pesan dicatat & membuka WhatsApp untuk dikirim ke +${waNumber}. Kamu tinggal balas langsung dari WhatsApp.`;
                }
                window.open(waUrl, "_blank", "noopener");
                contactForm.reset();
            } else if (contactFeedbackBox && contactFeedback) {
                contactFeedbackBox.hidden = false;
                contactFeedback.textContent = `Pesan dari ${name} disimpan ke riwayat lokal (zifzi_contact_inbox_v1). Isi whatsappNumber di PORTFOLIO_CONFIG agar langsung terhubung ke WA.`;
                contactForm.reset();
            }
        });
    }

    // =====================================================================
    // 8. NAVIGASI MOBILE & FITUR BAWAAN (THEME, GLITCH, SLIDER, LAZY)
    // =====================================================================
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!expanded));
            navMenu.classList.toggle("is-open");
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navToggle.setAttribute("aria-expanded", "false");
                navMenu.classList.remove("is-open");
            });
        });
    }

    const toggleBtn = document.getElementById("dark-mode-toggle");
    if (toggleBtn instanceof HTMLInputElement) {
        if (localStorage.getItem("theme") === "light") {
            body.classList.add("light-cyber");
            toggleBtn.checked = false;
        } else {
            body.classList.remove("light-cyber");
            toggleBtn.checked = true;
        }

        toggleBtn.addEventListener("change", () => {
            if (!toggleBtn.checked) {
                body.classList.add("light-cyber");
                localStorage.setItem("theme", "light");
            } else {
                body.classList.remove("light-cyber");
                localStorage.setItem("theme", "dark");
            }
        });
    }

    const elementsToGlitch = document.querySelectorAll(".cyber-badge, header h1, section h2");
    const cyberGlyphs = "0101/X-25/ΔΞΨ█▓░▄▀■+*";

    elementsToGlitch.forEach(el => {
        if (!(el instanceof HTMLElement)) return;
        const originalText = el.innerText;
        let runningGlitch = false;

        el.addEventListener("mouseenter", () => {
            if (runningGlitch) return;
            runningGlitch = true;
            let currentIteration = 0;

            const glitchInterval = setInterval(() => {
                el.innerText = originalText
                    .split("")
                    .map((char, index) => {
                        if (char === " " || char === "/" || !Number.isNaN(Number(char))) return char;
                        if (index < currentIteration) return originalText[index];
                        return cyberGlyphs[Math.floor(Math.random() * cyberGlyphs.length)];
                    })
                    .join("");

                currentIteration += originalText.length / 10;
                if (currentIteration >= originalText.length) {
                    clearInterval(glitchInterval);
                    el.innerText = originalText;
                    runningGlitch = false;
                }
            }, 30);
        });
    });

    const projContainer = document.querySelector(".proyek-container");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const viewport = document.querySelector(".slider-viewport");

    if (projContainer instanceof HTMLElement && prevBtn && nextBtn && viewport) {
        const jumpStep = 345;

        nextBtn.addEventListener("click", () => {
            const limitScroll = Math.max(0, projContainer.scrollWidth - viewport.clientWidth);
            if (limitScroll === 0) return;
            currentTranslation = currentTranslation < limitScroll
                ? Math.min(limitScroll, currentTranslation + jumpStep)
                : 0;
            projContainer.style.transform = `translateX(-${currentTranslation}px)`;
        });

        prevBtn.addEventListener("click", () => {
            const limitScroll = Math.max(0, projContainer.scrollWidth - viewport.clientWidth);
            if (limitScroll === 0) return;
            currentTranslation = currentTranslation > 0
                ? Math.max(0, currentTranslation - jumpStep)
                : limitScroll;
            projContainer.style.transform = `translateX(-${currentTranslation}px)`;
        });
    }

    function initLazyImages() {
        const lazyImages = document.querySelectorAll("img.lazy[data-src]");
        if ("IntersectionObserver" in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img instanceof HTMLImageElement) {
                            img.src = img.dataset.src || "";
                            img.classList.remove("lazy");
                        }
                        imageObserver.unobserve(entry.target);
                    }
                });
            });
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            lazyImages.forEach(img => {
                if (img instanceof HTMLImageElement) {
                    img.src = img.dataset.src || "";
                    img.classList.remove("lazy");
                }
            });
        }
    }

    initPreloader();
    initScrollReveal();
    initHeroCardTilt();
    initDynamicLanyard();
    initAuraLysCardWidgets();
    renderProfile();
    renderCV();
    initProjectControls();
    renderProjects();
    initCertificateControls();
    renderCertificates();
    initAchievementControls();
    renderAchievements();
    renderContacts();
    initLazyImages();
});
