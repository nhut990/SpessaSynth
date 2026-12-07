export const exportAudio = {
    button: {
        title: "Lưu âm thanh",
        description: "Lưu bản nhạc sang nhiều định dạng khác nhau"
    },

    formats: {
        title: "Chọn định dạng",
        formats: {
            wav: {
                button: {
                    title: "Âm thanh WAV (.wav)",
                    description:
                        "Xuất bài hát kèm các chỉnh sửa thành tệp âm thanh .wav"
                },
                options: {
                    title: "Tùy chọn xuất WAV",
                    description:
                        "Xuất tệp MIDI hiện tại thành WAV, áp dụng mọi chỉnh sửa đã thực hiện qua bộ điều khiển synthesizer.",
                    confirm: "Xuất",
                    normalizeVolume: {
                        title: "Chuẩn hóa âm lượng",
                        description:
                            "Giữ âm lượng ở cùng một mức, dù MIDI to hay nhỏ. Khuyên dùng."
                    },
                    additionalTime: {
                        title: "Thời gian thêm (giây)",
                        description:
                            "Thời gian thêm ở cuối bài để âm thanh kịp tắt dần. (giây)"
                    },
                    sampleRate: {
                        title: "Tần số lấy mẫu",
                        description:
                            "Tần số lấy mẫu của tệp xuất ra, tính bằng Hz. Hãy giữ nguyên nếu bạn không rõ mình đang làm gì."
                    },

                    separateChannels: {
                        title: "Tách kênh",
                        description:
                            "Lưu mỗi kênh thành một tệp riêng. Hữu ích cho các trình xem máy hiện sóng. Lưu ý: tùy chọn này sẽ tắt reverb và chorus.",
                        saving: {
                            title: "Tệp các kênh",
                            save: "Lưu kênh {0}",
                            saveAll: "Lưu tất cả"
                        }
                    },
                    loopCount: {
                        title: "Số lần lặp",
                        description: "Số lần lặp lại bài hát"
                    }
                },
                exportMessage: {
                    message: "Đang xuất âm thanh WAV...",
                    addingEffects: "Đang thêm hiệu ứng...",
                    estimated: "Còn lại:",
                    convertWav: "Đang chuyển sang wav..."
                }
            },

            midi: {
                button: {
                    title: "MIDI (.mid)",
                    description:
                        "Xuất tệp MIDI kèm các thay đổi bộ điều khiển và nhạc cụ đã áp dụng"
                }
            },

            soundfont: {
                button: {
                    title: "SoundFont (.sf2, .sf3)",
                    description: "Xuất tệp SoundFont2"
                },

                options: {
                    title: "Tùy chọn xuất SF",
                    confirm: "Xuất",
                    trim: {
                        title: "Cắt gọn",
                        description:
                            "Xuất soundfont đã cắt gọn, chỉ giữ các nhạc cụ và mẫu mà tệp MIDI sử dụng"
                    },
                    compress: {
                        title: "Nén",
                        description:
                            "Nén các mẫu bằng Ogg Vorbis (có mất dữ liệu) nếu chưa được nén. Giảm đáng kể dung lượng tệp. " +
                            "Nếu soundfont đã được nén sẵn thì sẽ không bị giải nén, kể cả khi tắt tùy chọn này"
                    },
                    quality: {
                        title: "Chất lượng nén",
                        description: "Chất lượng nén. Càng cao càng tốt"
                    }
                },

                exportMessage: {
                    message: "Đang xuất SoundFont..."
                }
            },

            dls: {
                button: {
                    title: "DLS (.dls)",
                    description: "Xuất SoundFont thành DLS"
                },
                warning: {
                    title: "Cảnh báo xuất DLS",
                    message:
                        "Xuất DLS còn hạn chế và có thể tạo ra tệp lỗi với các SoundFont lớn và phức tạp.",
                    details: "Thông tin thêm",
                    confirm: "Vẫn xuất"
                },

                exportMessage: {
                    message: "Đang xuất DLS..."
                }
            },

            rmidi: {
                button: {
                    title: "MIDI nhúng (.rmi)",
                    description:
                        "Xuất MIDI đã chỉnh sửa cùng soundfont đã cắt gọn được nhúng vào một tệp duy nhất. " +
                        "Lưu ý: định dạng này chưa được hỗ trợ rộng rãi"
                },

                progress: {
                    title: "Đang xuất MIDI nhúng...",
                    loading: "Đang tải Soundfont và MIDI...",
                    modifyingMIDI: "Đang chỉnh sửa MIDI...",
                    modifyingSoundfont:
                        "Đang cắt gọn Soundfont... (có thể mất một lúc!)",
                    saving: "Đang lưu RMIDI...",
                    done: "Hoàn tất!"
                },

                options: {
                    title: "Tùy chọn xuất RMIDI",
                    description:
                        "Nhúng SoundFont + MIDI hiện tại thành RMIDI và áp dụng mọi chỉnh sửa đã thực hiện qua bộ điều khiển synthesizer.",
                    confirm: "Xuất",
                    compress: {
                        title: "Nén",
                        description:
                            "Nén Soundfont bằng Ogg Vorbis (có mất dữ liệu). Giảm đáng kể dung lượng tệp. Khuyên dùng."
                    },
                    quality: {
                        title: "Chất lượng nén",
                        description: "Chất lượng nén. Càng cao càng tốt."
                    },
                    bankOffset: {
                        title: "Độ lệch bank",
                        description:
                            "Độ lệch bank của tệp. Khuyên dùng giá trị 0. Chỉ thay đổi nếu bạn biết mình đang làm gì."
                    },
                    adjust: {
                        title: "Điều chỉnh MIDI",
                        description:
                            "Điều chỉnh tệp MIDI cho phù hợp với SoundFont. Hãy để bật nếu bạn không rõ mình đang làm gì."
                    }
                }
            }
        },
        metadata: {
            songTitle: {
                title: "Tên bài:",
                description: "Tên bài hát"
            },
            album: {
                title: "Album:",
                description: "Album của bài hát"
            },
            artist: {
                title: "Nghệ sĩ:",
                description: "Nghệ sĩ của bài hát"
            },
            albumCover: {
                title: "Ảnh bìa album:",
                description: "Ảnh bìa album của bài hát"
            },
            creationDate: {
                title: "Ngày tạo:",
                description: "Ngày tạo bài hát"
            },
            genre: {
                title: "Thể loại:",
                description: "Thể loại của bài hát"
            },
            comment: {
                title: "Ghi chú:",
                description: "Ghi chú của bài hát"
            },
            duration: {
                title: "Thời lượng:",
                description: "Thời lượng bài hát"
            },
            subject: {
                title: "Chủ đề:",
                description: "Chủ đề của bài hát"
            },
            software: {
                title: "Phần mềm:",
                description: "Phần mềm dùng để soạn bài hát"
            }
        }
    }
};
