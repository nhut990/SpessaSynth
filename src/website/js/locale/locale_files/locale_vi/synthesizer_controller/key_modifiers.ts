export const keyModifiers = {
    button: {
        title: "Chỉnh sửa phím",
        description: "Chỉnh các thông số của từng phím"
    },

    mainTitle: "Trình chỉnh sửa phím",

    detailedDescription:
        "Menu này cho phép bạn chỉnh một nốt MIDI trên một kênh nhất định.\n" +
        "Hiện tại bạn có thể chỉnh velocity và gán patch (nhạc cụ) mà nốt đó sử dụng.\n" +
        " Điều này đặc biệt hữu ích với trống.",

    prompt: "Bạn muốn làm gì?",

    selectKey: {
        prompt: "Hãy nhấn phím bạn muốn chỉnh trên bàn phím.",
        title: "Chọn phím",
        change: "Đổi phím"
    },

    selectedChannel: {
        title: "Kênh đã chọn",
        description: "Kênh chứa phím mà bạn muốn chỉnh"
    },

    selectedKey: {
        title: "Phím đã chọn: {0}",
        description: "Bạn đã chọn nốt MIDI số {0}"
    },

    modifyKey: {
        title: "Chỉnh một phím",
        description: "Chỉnh một phím trên một kênh nhất định",
        velocity: {
            title: "Ghi đè velocity",
            description:
                "Velocity dùng cho phím này, bỏ qua velocity của MIDI. Để -1 nếu không thay đổi"
        },
        gain: {
            title: "Độ lợi",
            description:
                "Độ lợi tuyến tính cho tiếng này. Đặt bằng 1 nếu không thay đổi."
        },
        preset: {
            title: "Ghi đè preset",
            description: "Preset dùng cho phím này.",
            unchanged: "Không thay đổi"
        },
        apply: {
            title: "Áp dụng",
            description: "Áp dụng chỉnh sửa đã chọn"
        }
    },

    removeModification: {
        title: "Gỡ chỉnh sửa",
        description: "Gỡ chỉnh sửa khỏi một phím trên một kênh nhất định",

        remove: {
            title: "Gỡ bỏ",
            description: "Gỡ chỉnh sửa của phím này"
        }
    },

    resetModifications: {
        title: "Đặt lại thay đổi",
        description: "Xóa và đặt lại mọi chỉnh sửa phím trên tất cả các kênh",

        confirmation: {
            title: "Xác nhận thao tác",
            description: "Bạn có chắc muốn gỡ TẤT CẢ chỉnh sửa không?"
        }
    }
};
