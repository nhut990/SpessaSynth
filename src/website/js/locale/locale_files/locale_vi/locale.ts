import { settingsLocale } from "./settings/settings.js";
import { musicPlayerModeLocale } from "./music_player_mode.js";
import { synthesizerControllerLocale } from "./synthesizer_controller/synthesizer_controller.js";
import { sequencerControllerLocale } from "./sequencer_controller.js";
import { exportAudio } from "./export_audio.js";

export const localeVietnamese = {
    localeName: "Tiếng Việt",
    // Title message
    titleMessage: "SpessaSynth: Bộ tổng hợp âm thanh SF2/DLS bằng Javascript",
    demoTitleMessage:
        "SpessaSynth: Bộ tổng hợp âm thanh SF2/DLS bằng Javascript - Bản demo trực tuyến",

    synthInit: {
        genericLoading: "Đang tải...",
        loadingSoundfont: "Đang tải SoundFont...",
        loadingBundledSoundfont: "Đang tải SoundFont đi kèm...",
        startingSynthesizer: "Đang khởi động bộ tổng hợp...",
        savingSoundfont: "Đang lưu SoundFont để dùng lại...",
        noWebAudio: "Trình duyệt của bạn không hỗ trợ Web Audio.",
        done: "Sẵn sàng!"
    },

    // Top bar buttons
    midiUploadButton: "Tải lên tệp MIDI",

    extraBank: {
        title: "Chọn bank bổ sung",
        offset: {
            title: "Độ lệch bank",
            description: "Độ lệch bank cho bank bổ sung"
        },
        file: {
            title: "Sound bank",
            description: "Chọn sound bank (DLS/SF2/SF3)"
        },
        confirm: {
            title: "Xác nhận",
            description: "Xác nhận và áp dụng bank bổ sung"
        },
        clear: {
            title: "Xóa",
            description: "Xóa bank bổ sung"
        },
        button: "Thêm sound bank bổ sung"
    },

    exportAudio: exportAudio,

    error: "Lỗi",
    yes: "Có",
    no: "Không",
    none: "Không có",

    demoSoundfontUploadButton: "Tải lên soundfont",
    demoGithubPage: "Trang dự án",
    discord: "Tham gia máy chủ Discord!",
    soundfontEditor: "Trình chỉnh sửa SF2/DLS",
    demoDownload: {
        main: "Tải xuống",
        downloadLocal: {
            title: "Tải bản Local Edition",
            description:
                "Tải SpessaSynth: Local Edition để dùng ngoại tuyến trên máy tính của bạn"
        }
    },
    demoSongButton: "Bài hát mẫu",
    credits: "Ghi công",
    dropPrompt: "Thả tệp vào đây...",

    warnings: {
        outOfMemory:
            "Trình duyệt của bạn đã hết bộ nhớ. Hãy thử dùng Firefox hoặc soundfont SF3. (xem lỗi trong console).",
        noMidiSupport:
            "Không phát hiện cổng MIDI nào, chức năng này sẽ bị vô hiệu hóa.",
        warning: "Cảnh báo",
        invalidMidiFile: "Tệp MIDI không hợp lệ:"
    },
    hideTopBar: {
        title: "Ẩn thanh trên cùng",
        description:
            "Ẩn thanh tiêu đề phía trên để có trải nghiệm liền mạch hơn"
    },

    convertDls: {
        title: "Chuyển đổi DLS",
        message:
            "Bạn có muốn chuyển DLS sang SF2 để dùng với các chương trình chỉ hỗ trợ SF2 không?"
    },

    // All translations split up
    musicPlayerMode: musicPlayerModeLocale,
    settings: settingsLocale,
    synthesizerController: synthesizerControllerLocale,
    sequencerController: sequencerControllerLocale
};
