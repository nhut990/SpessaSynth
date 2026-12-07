export const rendererSettingsLocale = {
    title: "Cài đặt hiển thị",

    mode: {
        title: "Chế độ hiển thị",
        description: "Đổi chế độ hiển thị trực quan của các kênh",
        waveforms: "Dạng sóng",
        spectrumSplit: "Phổ tần chia tách",
        spectrum: "Phổ tần",
        filledWaveforms: "Dạng sóng tô đầy"
    },

    noteFallingTime: {
        title: "Thời gian nốt rơi (mili giây)",
        description: "Tốc độ rơi của các nốt (về mặt hình ảnh)"
    },

    noteAfterTriggerTime: {
        title: "Thời gian nốt rơi sau khi kích hoạt (mili giây)",
        description:
            "Các nốt tiếp tục rơi bao lâu sau khi được kích hoạt. Bằng 0 nghĩa là kích hoạt ngay ở dưới cùng"
    },

    waveformThickness: {
        title: "Độ dày đường dạng sóng (px)",
        description: "Độ dày của các đường dạng sóng"
    },

    waveformSampleSize: {
        title: "Kích thước mẫu",
        description:
            "Mức độ chi tiết của phần hiển thị (Lưu ý: giá trị cao có thể ảnh hưởng hiệu năng). Giá trị cao cũng sẽ làm trễ âm thanh để đồng bộ dạng sóng với âm thanh"
    },

    waveformAmplifier: {
        title: "Độ khuếch đại",
        description: "Mức độ sống động của phần hiển thị"
    },

    toggleExponentialGain: {
        title: "Bật độ lợi theo hàm mũ",
        description:
            "Làm các chênh lệch độ lợi rõ hơn bằng cách tính chiều cao theo đường cong hàm mũ thay vì tuyến tính"
    },

    toggleDynamicGain: {
        title: "Bật độ lợi động",
        description:
            "Tự động điều chỉnh độ lợi để điểm cao nhất luôn chạm tới đỉnh khung hiển thị"
    },

    toggleLogarithmicFrequency: {
        title: "Bật tần số logarit",
        description:
            "Phân bố các dải tần theo thang logarit thay vì tuyến tính. Khuyên dùng"
    },

    toggleWaveformsRendering: {
        title: "Bật vẽ dạng sóng",
        description:
            "Bật vẽ dạng sóng của các kênh (các đường nhiều màu thể hiện âm thanh)"
    },

    toggleNotesRendering: {
        title: "Bật vẽ nốt nhạc",
        description: "Bật vẽ các nốt rơi khi phát tệp MIDI"
    },

    toggleDrawingActiveNotes: {
        title: "Bật vẽ nốt đang phát",
        description: "Bật hiệu ứng nốt sáng lên và phát sáng khi được bấm"
    },

    toggleDrawingVisualPitch: {
        title: "Bật vẽ cao độ trực quan",
        description:
            "Bật hiệu ứng nốt trượt sang trái hoặc phải khi dùng bánh xe pitch"
    },

    toggleRenderingDotDisplay: {
        title: "Bật vẽ màn hình chấm",
        description: "Bật vẽ các thông điệp GS/XG Dot Display"
    },

    toggleStabilizeWaveforms: {
        title: "Ổn định dạng sóng",
        description: "Bật kích hoạt kiểu máy hiện sóng (oscilloscope)"
    }
};
