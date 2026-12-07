import { channelControllerLocale } from "./channel_controller.js";
import { effectsConfig } from "./effects_config.js";
import { keyModifiers } from "./key_modifiers.js";

export const synthesizerControllerLocale = {
    toggleButton: {
        title: "Bộ điều khiển synthesizer (S)",
        description: "Hiện bộ điều khiển synthesizer"
    },

    // Meters
    mainVoiceMeter: {
        title: "Số tiếng: ",
        description: "Tổng số tiếng (voice) đang phát"
    },

    mainVolumeMeter: {
        title: "Âm lượng: ",
        description: "Âm lượng chính hiện tại của synthesizer"
    },

    mainPanMeter: {
        title: "Cân bằng L/R: ",
        description: "Cân bằng âm thanh stereo chính hiện tại của synthesizer"
    },

    mainTransposeMeter: {
        title: "Dịch tông: ",
        description:
            "Dịch tông: Dịch tông của synthesizer (theo nửa cung hoặc phím)"
    },

    // Buttons
    midiPanic: {
        title: "MIDI Panic",
        description: "MIDI Panic: Dừng ngay lập tức mọi tiếng đang phát"
    },

    systemReset: {
        title: "Đặt lại bộ điều khiển",
        description:
            "Đặt lại bộ điều khiển: Đưa mọi bộ điều khiển MIDI về giá trị mặc định"
    },

    showOnlyUsed: {
        title: "Chỉ hiện kênh đã dùng",
        description:
            "Chỉ hiện kênh đã dùng: Chỉ hiện các kênh MIDI đang được dùng trong bộ điều khiển synthesizer"
    },

    helpButton: {
        title: "Trợ giúp",
        description:
            "Trợ giúp: Mở một trang web bên ngoài có hướng dẫn sử dụng"
    },

    tabs: {
        description: "Thẻ: Chọn mục cần cấu hình",
        channels: "Kênh MIDI",
        reverb: "Reverb",
        chorus: "Chorus",
        delay: "Delay",
        insertion: "Insertion",
        configuration: "Cấu hình"
    },

    holdPedalDown: "Đang đạp pedal giữ (Shift)",
    keyboardMode: "Đang bật phát bằng bàn phím, nhấn ` để tắt",
    port: "Cổng {0} (nhấp để bật/tắt hiển thị)",
    channelController: channelControllerLocale,
    effectsConfig: effectsConfig,
    keyModifiers: keyModifiers
};
