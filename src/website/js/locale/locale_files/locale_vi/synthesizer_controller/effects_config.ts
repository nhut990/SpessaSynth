export const effectsConfig = {
    toggleLock: {
        title: "Bật/tắt khóa",
        description:
            "Bật/tắt khóa: Ngăn dữ liệu MIDI thay đổi các thông số của hiệu ứng."
    },

    misc: {
        title: "Cấu hình synthesizer",
        description: "Cấu hình các thiết lập khác của synthesizer.",

        interpolation: {
            description:
                "Nội suy: Chọn phương pháp nội suy của synthesizer",
            linear: "Nội suy tuyến tính",
            nearestNeighbor: "Láng giềng gần nhất",
            cubic: "Nội suy bậc ba"
        },

        sampleRate: {
            title: "Tần số lấy mẫu",
            description:
                "Tần số lấy mẫu: Đổi tần số lấy mẫu của synthesizer",
            warning:
                "Đổi tần số lấy mẫu cần tải lại trang. Bạn có chắc muốn tiếp tục không?"
        },

        voiceCap: {
            title: "Giới hạn tiếng",
            description:
                "Giới hạn tiếng: Số tiếng (voice) tối đa được phép phát cùng lúc"
        },

        msgsCutoff: {
            title: "Ngắt nốt kiểu MSGS",
            description:
                "Ngắt nốt kiểu MSGS: Ngắt ngay nốt trước đó trên cùng một phím, mô phỏng Microsoft GS Wavetable Synthesizer"
        },

        blackMidiMode: {
            title: "Chế độ Black MIDI",
            description:
                "Chế độ Black MIDI: Bật/tắt chế độ hiệu năng cao, đơn giản hóa hình ảnh và ngắt nốt nhanh hơn"
        },

        drumEditing: {
            title: "Chỉnh sửa trống",
            description:
                "Chỉnh sửa trống: Cho phép chỉnh sửa nhạc cụ trống qua các thông điệp MIDI system exclusive"
        },

        customVibrato: {
            title: "Vibrato tùy chỉnh",
            description: "Vibrato tùy chỉnh: Bật vibrato NRPN tùy chỉnh"
        }
    },

    reverb: {
        title: "Cấu hình reverb",
        description: "Cấu hình âm thanh của hiệu ứng reverb.",

        gain: {
            title: "Độ lợi: ",
            description:
                "Độ lợi: Thông số này đặt độ lợi của hiệu ứng. Lưu ý: giá trị này SẼ KHÔNG được lưu vào tệp MIDI khi xuất."
        },

        level: {
            title: "Mức: ",
            description: "Mức: Thông số này đặt lượng hiệu ứng."
        },

        preLowpass: {
            title: "Pre-LPF: ",
            description:
                "Pre-LPF: Có thể áp dụng bộ lọc thông thấp cho âm thanh đi vào hiệu ứng để cắt bớt dải tần số cao. " +
                "Giá trị càng cao thì càng cắt nhiều tần số cao," +
                " cho âm thanh hiệu ứng êm hơn."
        },

        character: {
            title: "Kiểu: ",
            description:
                "Kiểu: Thông số này chọn loại reverb. 0–5 là các hiệu ứng reverb," +
                " còn 6 và 7 là các hiệu ứng delay."
        },

        time: {
            title: "Thời gian: ",
            description:
                "Thời gian: Thông số này đặt khoảng thời gian tiếng vang kéo dài. " +
                "Giá trị càng cao thì tiếng vang càng dài."
        },

        delayFeedback: {
            title: "Feedback: ",
            description:
                "Feedback: Thông số này được dùng khi Kiểu reverb đặt là 6 hoặc 7. " +
                "Nó đặt cách delay lặp lại. " +
                "Giá trị càng cao thì delay lặp lại càng nhiều."
        },

        preDelayTime: {
            title: "Pre-delay: ",
            description:
                "Pre-delay: Thông số này đặt thời gian trễ trước khi nghe thấy tiếng vang. " +
                "Giá trị càng cao thì thời gian pre-delay càng dài, mô phỏng không gian vang lớn hơn."
        }
    },

    chorus: {
        title: "Cấu hình chorus",
        description: "Cấu hình âm thanh của hiệu ứng chorus.",

        gain: {
            title: "Độ lợi: ",
            description:
                "Độ lợi: Thông số này đặt độ lợi của hiệu ứng. Lưu ý: giá trị này SẼ KHÔNG được lưu vào tệp MIDI khi xuất."
        },

        level: {
            title: "Mức: ",
            description: "Mức: Thông số này đặt lượng hiệu ứng."
        },

        preLowpass: {
            title: "Pre-LPF: ",
            description:
                "Pre-LPF: Có thể áp dụng bộ lọc thông thấp cho âm thanh đi vào hiệu ứng để cắt bớt dải tần số cao. " +
                "Giá trị càng cao thì càng cắt nhiều tần số cao," +
                " cho âm thanh hiệu ứng êm hơn."
        },

        feedback: {
            title: "Feedback: ",
            description:
                "Feedback: Thông số này đặt tốc độ (tần số) điều biến âm thanh chorus. " +
                "Giá trị càng cao thì điều biến càng nhanh."
        },

        delay: {
            title: "Delay: ",
            description:
                "Delay: Thông số này đặt thời gian trễ của hiệu ứng chorus."
        },

        rate: {
            title: "Tốc độ: ",
            description:
                "Tốc độ: Thông số này đặt tốc độ (tần số) điều biến âm thanh chorus. " +
                "Giá trị càng cao thì điều biến càng nhanh."
        },

        depth: {
            title: "Độ sâu: ",
            description:
                "Độ sâu: Thông số này đặt độ sâu điều biến âm thanh chorus. " +
                "Giá trị càng cao thì điều biến càng sâu."
        },

        sendLevelToReverb: {
            title: "Mức gửi tới Reverb: ",
            description:
                "Mức gửi tới Reverb: Thông số này đặt lượng âm thanh chorus được gửi tới reverb. " +
                "Giá trị càng cao thì càng nhiều âm thanh được gửi."
        },

        sendLevelToDelay: {
            title: "Mức gửi tới Delay: ",
            description:
                "Mức gửi tới Delay: Thông số này đặt lượng âm thanh chorus được gửi tới delay. " +
                "Giá trị càng cao thì càng nhiều âm thanh được gửi."
        }
    },

    delay: {
        title: "Cấu hình delay",
        description: "Cấu hình âm thanh của hiệu ứng delay.",

        gain: {
            title: "Độ lợi: ",
            description:
                "Độ lợi: Thông số này đặt độ lợi của hiệu ứng. Lưu ý: giá trị này SẼ KHÔNG được lưu vào tệp MIDI khi xuất."
        },

        level: {
            title: "Mức: ",
            description: "Mức: Thông số này đặt lượng hiệu ứng."
        },

        preLowpass: {
            title: "Pre-LPF: ",
            description:
                "Pre-LPF: Có thể áp dụng bộ lọc thông thấp cho âm thanh đi vào hiệu ứng để cắt bớt dải tần số cao. " +
                "Giá trị càng cao thì càng cắt nhiều tần số cao," +
                " cho âm thanh hiệu ứng êm hơn."
        },

        timeCenter: {
            title: "Thời gian giữa: ",
            description:
                "Thời gian giữa: Hiệu ứng delay có ba thời gian trễ: giữa, " +
                "trái và phải (khi nghe stereo). " +
                "Thời gian giữa đặt thời gian trễ của delay ở giữa."
        },

        timeRatioLeft: {
            title: "Tỉ lệ thời gian trái: ",
            description:
                "Tỉ lệ thời gian trái: Thông số này đặt thời gian trễ của " +
                "delay bên trái theo phần trăm của Thời gian giữa (tối đa 1,0 giây)."
        },

        timeRatioRight: {
            title: "Tỉ lệ thời gian phải: ",
            description:
                "Tỉ lệ thời gian phải: Thông số này đặt thời gian trễ của " +
                "delay bên phải theo phần trăm của Thời gian giữa (tối đa 1,0 giây)."
        },

        levelCenter: {
            title: "Mức giữa: ",
            description:
                "Mức giữa: Thông số này đặt âm lượng của delay ở giữa. " +
                "Giá trị càng cao thì delay giữa càng to."
        },
        levelLeft: {
            title: "Mức trái: ",
            description:
                "Mức trái: Thông số này đặt âm lượng của delay bên trái. " +
                "Giá trị càng cao thì delay trái càng to."
        },
        levelRight: {
            title: "Mức phải: ",
            description:
                "Mức phải: Thông số này đặt âm lượng của delay bên phải. " +
                "Giá trị càng cao thì delay phải càng to."
        },

        feedback: {
            title: "Feedback: ",
            description:
                "Feedback: Thông số này ảnh hưởng số lần delay lặp lại. " +
                "Với giá trị 0, delay sẽ không lặp lại. " +
                "Giá trị càng cao thì lặp lại càng nhiều." +
                " Với giá trị âm (-), delay giữa sẽ được hồi tiếp với pha đảo ngược." +
                " Giá trị âm hiệu quả với thời gian trễ ngắn."
        },

        sendLevelToReverb: {
            title: "Mức gửi tới Reverb: ",
            description:
                "Mức gửi tới Reverb: Thông số này đặt lượng âm thanh delay được gửi tới reverb. " +
                "Giá trị càng cao thì càng nhiều âm thanh được gửi."
        }
    },

    insertion: {
        title: "Cấu hình hiệu ứng Insertion",
        description:
            "Chọn hiệu ứng Insertion và cấu hình âm thanh của nó.",

        sendLevelToReverb: {
            title: "Mức gửi tới Reverb: ",
            description:
                "Mức gửi tới Reverb: Điều chỉnh mức gửi tới Reverb của âm thanh sau hiệu ứng insertion. " +
                "Giá trị càng cao thì càng nhiều âm thanh được gửi."
        },

        sendLevelToChorus: {
            title: "Mức gửi tới Chorus: ",
            description:
                "Mức gửi tới Chorus: Điều chỉnh mức gửi tới Chorus của âm thanh sau hiệu ứng insertion. " +
                "Giá trị càng cao thì càng nhiều âm thanh được gửi."
        },

        sendLevelToDelay: {
            title: "Mức gửi tới Delay: ",
            description:
                "Mức gửi tới Delay: Điều chỉnh mức gửi tới Delay của âm thanh sau hiệu ứng insertion. " +
                "Giá trị càng cao thì càng nhiều âm thanh được gửi."
        }
    }
};
