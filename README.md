# ECU TL V362 Racing — Mobile PB4

Bản V362 5MS OUTPUT EXPERIMENTAL tối ưu điện thoại Bluefy iOS. Chỉ thay đổi giao diện và thao tác cảm ứng; dùng nguyên protocol ECU TL, không dùng protocol REDLEO.

## Mở trên iPhone
Mở https://letan99vl.github.io/App-tuner-ECU-TL/ trong Bluefy. Bật Bluetooth, cấp quyền BLE. Đọc đúng trang trước khi chỉnh. Không chạy thử trên đường; tuân thủ các giới hạn BENCH của V362.

## Map cảm ứng theo Blink-Redleo
- Chạm góc trên trái, cuộn nếu cần, chạm góc dưới phải để tô vùng. Chạm trong vùng để trở lại một ô; chạm ngược hướng sẽ đặt lại góc đầu.
- Quét: kéo ngón tay chọn hình chữ nhật; tắt Quét để cuộn tự nhiên.
- 1 / 0.1 / 0.01 và Unit / % dùng bước chỉnh gốc ECU TL; bước nhỏ hơn độ phân giải của map bị vô hiệu ở chế độ Unit.
- Cụm bên phải: lưu FRAM, +/−, I (chỉ INJ VE), bàn phím số. Bàn phím chỉ gửi qua hàm RAM LIVE gốc khi nhấn Áp dụng RAM, không gửi mỗi phím số. Nút RAM và Lưu ở trên vẫn dùng luồng V362.
- LIVE: tự cuộn khi bật; thao tác tay tạm dừng tự cuộn. A1–A4 thay đổi kích thước ô. ⚙ mở công cụ gốc và giới hạn tua. Menu mở các chức năng còn lại.
- Thông báo thường nằm ở dải dưới map; chạm dải để xem lịch sử. Tiến độ truyền ở dải phía trên, không che map. Các modal lỗi/xác nhận quan trọng giữ nguyên.

## QA
Chromium cảm ứng 390×650, 360×600, 844×390, desktop 1440×900; thử chọn hai góc, chạm trong vùng, đảo góc, quét bằng CDP touch, vuốt, +/- 0.1, bàn phím nhập/áp dụng offline, toast và tiến độ không chồng map. Dữ liệu mẫu trong kiểm thử, chưa xác minh kết nối Bluefy/iPhone/ECU thật. Không sửa firmware.

## Mobile V3
Hiển thị thêm ECT (°C), thời gian phun sau bù (ms), góc lửa cuối (°) ngay trên map. Hai hàng khi đứng, một hàng khi ngang. Dùng lại dữ liệu LIVE hiện có, không thay đổi firmware, giao thức hoặc thao tác map.

## Mobile PB4
Số phiên bản app PB4 hiển thị cạnh logo ECU TL. Điện áp BAT hiển thị phía trái nút kết nối/ngắt Bluetooth, lấy từ batLive; hiện — nếu chưa kết nối, mất kết nối hoặc mẫu LIVE quá 3 giây. Giữ đủ sáu thông số LIVE của V3.

## Quy ước phát hành cố định
Mọi bản cập nhật của ứng dụng đều phát hành tại duy nhất https://letan99vl.github.io/App-tuner-ECU-TL/ (GitHub Pages từ main, thư mục gốc). Không đổi địa chỉ hoặc thêm hậu tố phiên bản vào link người dùng. Mỗi lần phát hành, tăng số PB cạnh logo và tăng tham số phiên bản nội bộ của các tài nguyên CSS/JS để tránh cache cũ. Kiểm thử bản mới trước khi cập nhật main. Người dùng tải lại trang nếu Bluefy đang giữ trang cũ.

## PB4 — V363 HOT RESTART + CRANK IGNITION SELECT
- Giữ giao diện mobile Blink-Redleo, Bluefy BLE, sáu thông số LIVE, nhãn PB4 và điện áp BAT bên trái nút Bluetooth.
- Tab Tùy chọn có card "Đánh lửa khi đề · CRANK 360°": Mode 1 nạp ở cạnh lên R6, nhả khi có cạnh xuống R6 hợp lệ, timeout bảo vệ 6 ms; Mode 2 nạp ở cạnh lên R6, nhả sau 5 ms (mặc định). Có ĐỌC ECU, ÁP DỤNG RAM-only và đọc lại xác minh; mất nguồn trở về Mode 2.
- Hot restart: sau 200 ms không có cạnh CKP hợp lệ và hai ngõ ra đã OFF, ECU cho phép CRANK 360° lại. Không có chân nhận biết nút đề riêng; nhận biết dựa trên CKP im lặng.
- Yêu cầu firmware ECU tương thích có lệnh CRANKIGN và cờ R6EDGE=1 / OUTPUT_EXPERIMENTAL=1. Bản cập nhật này chỉ cập nhật Tuner HTML, không nạp hoặc thay đổi firmware. Nếu ECU chưa hỗ trợ, thao tác ĐỌC ECU sẽ báo lỗi thay vì xác nhận giả.
- BENCH ONLY, chỉ dùng tải giả. Không thử bobin thật hoặc chạy xe đường khi chưa kiểm chứng bằng oscilloscope và phần cứng phù hợp.

## Link phát hành cố định
Mọi bản phát hành dùng duy nhất https://letan99vl.github.io/App-tuner-ECU-TL/ . Không đổi URL người dùng; chỉ thay đổi nội dung nhánh main.

## PB5 — Sửa nhập thông số trên điện thoại

- Giữ thanh trên hai hàng trên màn hình hẹp, kể cả khi chiều cao viewport bị giảm; không để nút chen vào logo/BAT/Bluetooth.
- Đưa RPM mục tiêu của trang bù lửa ga-lăng-ti lên trước phần diễn giải. Bàn phím số trong app giữ tên thông số, giá trị cũ/mới, đơn vị và bước tăng giảm gốc (RPM ±50). Hủy không thay đổi dữ liệu; Xác nhận chuyển đúng một lần qua handler change gốc, vẫn tuân thủ các điều kiện kiểm tra và ghi ECU gốc. Các input máy tính giữ nguyên.
- Sửa nhóm trang Tùy chọn để đủ 8 card V363; có nhóm Lửa khi đề riêng. Khôi phục cảnh báo CKP yên ít nhất 1 giây cho thao tác đổi CRANKIGN thủ công theo file nguồn V363, tách khỏi ngưỡng hot restart 200 ms.
- QA Chromium cảm ứng offline: 390×650, 390×360, 360×600, 320×568, 844×390 và desktop 1440×900; thử nhập RPM, ±50, hủy, xác nhận, từ chối ngoài giới hạn, đổi trang hủy bản nháp, map 420 ô, chọn vùng 9 ô và bàn phím map. Chưa xác minh trên iPhone/Bluefy hoặc ECU thật.
- Duy nhất URL https://letan99vl.github.io/App-tuner-ECU-TL/ ; cache key tài nguyên v=5, số PB5 cạnh logo.

## PB6 — Sửa chống che giao diện + tính năng Tuner V365
- Cùng URL GitHub Pages; cache key v=6. Giữ các chức năng và giao thức PB5, bổ sung A1–A4 trực tiếp, menu cuộn độc lập và bàn phím số dùng visualViewport cho map, RPM, bước chỉnh, điền vùng, cảm biến và các ô số khác. Hủy không sửa dữ liệu; xác nhận gọi handler gốc. Không render lại trang khi xoay màn hình.
- Nhập tqECU REDLEO đủ 4 bộ (3.360 ô), kiểm tra trục/đơn vị, đọc CRC gốc, xác nhận hai bước khi máy dừng, lưu và xác minh từng bộ; không sửa các ô khác hay map đang chọn. Không đảm bảo giao dịch nguyên tử qua 4 bộ nếu mất nguồn giữa chừng.
- CRANKIGN hỗ trợ xác nhận FRAM từ V365 và phản hồi RAM_ONLY của firmware cũ. Dải nhập giới hạn tua 2.000–15.000 RPM; giá trị mặc định cũ 11.500 giữ nguyên, giới hạn thực phụ thuộc firmware. Không thay đổi giới hạn Auto Tune hay bảo vệ firmware. Không đổi firmware; BENCH ONLY. Không sử dụng bản LAB offline để thay thế toàn bộ website.
- Kiểm tra cú pháp JS và thử parser/luồng ghép 4 map với transport giả trước khi commit; chưa xác minh Bluefy/ECU thật trên bản web tích hợp.

## PB7 — V365 SHARED4 FIRST READ B64
- Nguồn: ECU_TL_V365_SHARED4_FIRST_READ_B64_TUNER.html; giữ logic Tuner/protocol của file người dùng, giao diện mobile PB6, nhãn PB7 và cache key v=7. URL không thay đổi.
- Thương lượng PACKCAP; READPACK tối đa 240 ô/khối Base64 kèm CRC32, hỗ trợ READBLOCK cũ. Đọc 4 map SHARED4: 2.871 ô bộ đầu và tối đa 1.262 ô riêng mỗi bộ còn lại (6.657 ô khi đọc gọn; tổng 11.484 ô xác minh). Cache chỉ dùng khi CRC hiện tại khớp; tự đọc đầy đủ nếu dữ liệu dùng chung không khớp. Không tự ghi ECU khi đọc.
- Giữ luồng xác nhận trong app, BLE, CRANKIGN, REDLEO 4 bộ và ràng buộc nguồn V365. Tương thích nguồn mới đã bỏ nút RAM riêng; Lưu ngay và các thao tác map vẫn theo nguồn. Hiện Hủy/Xác nhận trên màn hình hẹp, giữ bản nháp khi xoay.
- Kiểm tra byte nguồn, cú pháp JavaScript, mô phỏng READPACK/CRC, SHARED4, cache và đọc đầy đủ dự phòng. Chưa kiểm chứng thời gian truyền, iPhone/Bluefy hay ECU thật. BENCH ONLY; không đổi firmware.

## PB8 — Giao diện AFR tối ưu điện thoại
- Cùng URL Pages, nhãn PB8, tài nguyên v=8. Chỉ thay đổi trình bày của AFR mục tiêu / AFR thu thập / AFR + Xăng 50/50 / Cài đặt. Thu gọn thanh nút, ưu tiên bảng; hiện trực tiếp Tạm dừng, Hủy thử, Lưu. Nút LIVE + mở lại đồng hồ chung; nút Chi tiết mở chú giải, chẩn đoán và thông tin ô. Giữ nội dung trạng thái và cảnh báo; dữ liệu không đổi.
- A1–A4 thay select cỡ ô trên mobile, gọi đúng handler change của select gốc. 50/50 xếp trên/dưới khi dọc, trái/phải khi ngang thấp; giữ đồng bộ cuộn cả hai trục, kích thước hai tiêu đề bằng nhau. Màn rất nhỏ cho cuộn khu vực AFR để không mất bảng và nút.
- Kiểm tra Chromium offline với file V365 nguồn và shell mô phỏng PB7 tại 390×844, 320×568, 844×390: bốn view, A1, 420 ô, cuộn đồng bộ, LIVE + và Chi tiết. Chưa xác minh bản tích hợp trên Bluefy/iPhone thật. Mọi inline script ECU/Auto Tune, protocol SHARED4, READPACK, giới hạn và điều kiện ghi giữ nguyên. BENCH ONLY.

## PB9 — Hiệu năng và thao tác mobile
- Chỉ cập nhật DOM ô AFR/xăng khi giá trị, màu, dấu, trạng thái hoặc tooltip thay đổi; giữ nguyên tính toán 420 ô, thuật toán Auto Tune, dữ liệu và giao thức. Giảm quét input DOM do cập nhật LIVE. 
- Bảo vệ chỉnh tay, ghi/lưu thường, đổi bộ, nhập dữ liệu khi Auto Tune đang chạy, giữ token RAM thử hoặc còn trạng thái chưa xác minh. Cho phép đọc 2 map để phục hồi, Tạm dừng, Hủy thử, Lưu Auto Tune và Dừng ngõ ra theo handler gốc. Bản nháp bàn phím bị hủy khi đổi kết nối/epoch. Dữ liệu offline có chủ ý vẫn đọc/chỉnh theo cơ chế file gốc; không coi là dữ liệu ECU.
- Vùng map full-width khi chưa chọn ô; nhớ cỡ ô, trang và vị trí cuộn trong sessionStorage (chỉ giao diện; không tự SELECT map ECU, không lưu calibration). Theo ô LIVE chỉ khi còn mẫu thật; tạm nghỉ khi chạm bảng. AFR có Theo ô riêng, mặc định tắt. 
- Nhãn SHARED4 theo capability S4=1, cảnh báo mất kết nối/LIVE cũ/khóa chỉnh tay, nút xem đầy đủ RAM/FRAM. Tiến độ đọc kèm tốc độ ô xác minh và ETA ước tính theo bước (không phải tốc độ byte Bluetooth, không tính xác minh cuối). 
- QA: compile JS, mock kiểm tra cập nhật DOM sai khác, khóa phiên và đối chiếu các dòng tính toán/transport. Chưa chạy ECU thật hoặc kiểm tra layout Bluefy thực tế. Không đổi firmware, không thay quy tắc ghi RAM/FRAM.

## PB10 — Mặc định AFR theo yêu cầu
- PA0: 0,000 V = AFR 10; 3,230 V = AFR 20; dead time 1,00 ms; delay Wideband 50 ms; chờ thêm sau chỉnh 100 ms. Các trường có giá trị thực, không phải placeholder. Kiểm tra Wideband và dead time thực tế trước khi chạy thử bàn.
- Mức tăng/giảm yêu cầu mặc định 10%/10%; giữ giới hạn hiệu lực AT=337 +3%/−2% mỗi lần, hiển thị cả yêu cầu và hiệu lực ngay trong Cài đặt. Không đổi ngưỡng tổng, điều kiện ghi thử, firmware hoặc lệnh giao thức. Chờ thêm 100 ms không đồng nghĩa xác minh xong trong 100 ms: giữ 5 mẫu / 0,8 s và 2 cửa sổ, đối chiếu lân cận, xác minh đọc lại RAM/FRAM.
- QA: kiểm tra cú pháp, chạy mô phỏng cfg và hai điểm hiệu chuẩn, kiểm tra clamp mức yêu cầu 10% và biên cài đặt. Chưa kiểm thử trên động cơ/Bluefy thật. BENCH/DYNO ONLY.

## PB11 — V365 AUTOTUNE_NOLOCK12
- Thay nền HTML bằng toàn bộ ECU_TL_V365_AUTOTUNE_NOLOCK12_TUNER.html (CRC32 0CE77EEB); giữ giao diện mobile PB6–PB10, khóa chỉnh tay, render sai khác và bảng so sánh trước/sau. Bao gồm cập nhật CYCLE360/720 COUNTERFIX của file nguồn.
- Auto Tune thật: giữ nguyên ATPIPE, xác minh hai cửa sổ, hoàn tác riêng bước, ATSAVE vào map RAM và FRAM nền, dừng khi trạng thái không chắc chắn. Không tắt bảo vệ; không thay BIN. BENCH/DYNO ONLY, sao lưu map gốc và kiểm tra hiệu chuẩn trước thử.
- Mặc định 0 V = AFR 10; 3,230 V = AFR 20; dead 1 ms; trễ 50 ms; chờ thêm 100 ms; tăng/giảm 10% nếu BIN đáp ứng ATPIPE 1 RAM_COMMIT FRAM_BACKGROUND UP10 DOWN10. BIN không hỗ trợ bị từ chối theo code gốc.
- QA: checksum nguồn, compile JS, đối chiếu script giao thức/thuật toán và toàn bộ handler ATPIPE/tick/commit/rollback giữ nguyên, mock cfg và render, ID mobile. Chưa thử Bluefy/ECU/động cơ thật.

## PB12 — V365 AUTOTUNE FAST1S GAIN100
- Nguồn ECU_TL_V365_AUTOTUNE_FAST1S_GAIN100_TUNER.html (CRC32 44EE22DA); áp dụng đủ 11 vùng thay đổi so với NOLOCK12, giữ nguyên bổ sung PB11 và mobile, nhãn PB12 và tài nguyên v=12.
- Gain cho phép 5–100% (mặc định nguồn 20%); giữ giới hạn từng bước theo capability ECU. Tái sử dụng bằng chứng sau bước đã xác minh khi đủ điều kiện; kiểm tra mẫu ADC mới, kiểm tra FRAM theo nhịp thưa hoặc hàng chờ đầy, hạn chế vẽ heatmap khoảng 4 Hz. Khoảng một giây/bước là mục tiêu, chưa đo thực tế. Giữ kiểm tra an toàn và xác nhận FRAM.
- Giữ mặc định PB11: 0 V = AFR 10; 3,230 V = AFR 20; dead 1 ms; delay 50 ms; chờ thêm 100 ms; tăng/giảm 10% khi BIN tương thích. BENCH/DYNO ONLY; không đổi firmware.
- QA: so sánh đầy đủ hai file nguồn, checksum vùng thay đổi, tái tạo đúng đuôi nguồn mới từ 11 vùng diff, đảo patch về PB11, compile JS, thử cfg (gain 20/100/101), hiệu chuẩn và cửa sổ. Chưa thử Bluefy/ECU thật.

## PB13 — Bỏ ngưỡng phụ ở Tuner theo yêu cầu
- Không còn các ngưỡng phụ ở app: trần TPS 60%, ECT tối thiểu 70°C, chênh TPS trong ô, dao động AFR (0,45 / 0,35), MAP (2/3 kPa), ECT/IAT (3/5°C), điện áp bình (350/500 mV). Mô hình K tham khảo vẫn có thể lọc mẫu theo nhiệt/điện áp, nhưng không quyết định cho phép chỉnh. TPS vẫn được dùng để xác định đúng ô.
- Giữ nguyên quyền ECU gate=1, ATBEGIN/ATTRY/ATSAVE, xác minh đúng ô/generation/sequence, ADC mới, trễ Wideband, PW/base/duty, RUN 720°, dải 1.000–10.000 RPM, AFR 10–16, hai cửa sổ xác minh cải thiện, lưu nền FRAM và hoàn tác. Không thay firmware; nếu BIN còn ràng buộc TPS/ECT hay cảm biến thì app vẫn phải tuân theo. Không cam kết ghi được ở mọi tải hoặc nhiệt độ. Bỏ ngưỡng phụ có thể làm mẫu không đại diện khi tải/nhiệt/nguồn thay đổi; chỉ BENCH/DYNO, sao lưu và thử ở tải ổn định.
- QA: compile JS, mô phỏng mẫu cùng ô dao động ở các thông số được yêu cầu, loại mẫu khác ô/chế độ/PW, xác minh chiều phản hồi, đối chiếu các script protocol/transport và lệnh giao dịch không đổi. Chưa kiểm thử ECU thật.

## PB14 — Chuyển ô khi đang xác minh Auto Tune
- Khi đang giữ một bước thử RAM chưa xác minh, hai mẫu vị trí ATSTAT mới liên tiếp (cùng ô mới, profile/sequence, RUN, RTT và khoảng mẫu tối đa 250 ms) kích hoạt hoàn tác bước cũ, không đợi 30 giây. Một lần nhảy ô hoặc mẫu trùng/ngắt quãng không đủ. Ô mới không cần đủ điều kiện ghi để được hoàn tác bước cũ.
- Dùng ATCANCEL + ATSTATE gốc; ACK chưa chắc chắn vẫn dừng an toàn. Giữ map chính, lịch sử lưu, hàng chờ FRAM và bước đã đủ xác minh. Xóa bằng chứng ứng viên ô mới để đo lại sau hoàn tác. Giữ cooldown ô cũ, gate ECU, ADC, PW/duty và quy tắc xác minh. Timeout 30 giây vẫn áp dụng nếu không xác minh được mà chưa xác nhận chuyển ô.
- QA: compile JS, 10 trường hợp không được chuyển, ưu tiên commit đã xác minh và rollback bất thường, mô phỏng ACK thành công/thất bại và bảo toàn FRAM. Không đổi lệnh ECU, hàm rollback/commit hoặc firmware. Chưa thử Bluefy/ECU thật; BENCH/DYNO ONLY.

## PB15 — Khóa AFR độc lập từng ô
- Khi một ô có AFR trong deadband qua hai cửa sổ hợp lệ, khóa ngay bằng ✓✓, không yêu cầu K lân cận. Không còn tạo trạng thái khóa tạm theo K. K vẫn là thông tin chẩn đoán.
- Giữ nguyên phân biệt xác nhận FRAM (◷ khi đang thử/lưu nền), quy tắc mở khóa khi đo thấy lệch mục tiêu, khóa kiểm tra bất thường, giới hạn ECU, xác minh sau chỉnh, hoàn tác và chuyển ô PB14. Không đổi BIN.
- QA: compile JS; mô phỏng ô duy nhất không có hàng xóm, một/hai cửa sổ, biên deadband, AFR lệch, thu thập chỉ đọc, ô bị chặn và ngoài RPM; đối chiếu handler giao dịch và PB14 không đổi. Chưa thử ECU thật; BENCH/DYNO ONLY.

## PB16 — Khóa cứng ô đạt AFR
- Hai cửa sổ AFR đạt mục tiêu vẫn là điều kiện khóa ✓✓ độc lập. Sau khi khóa, các mẫu AFR hợp lệ tiếp tục cập nhật hiển thị và cảnh báo lệch, nhưng không tạo đề xuất, tự mở khóa hoặc ghi xăng lại cho ô đó. Ô khác vẫn canh bình thường. Mở khóa ô thủ công để cho phép canh lại.
- Giữ khóa trong cùng phiên hợp lệ, kể cả khi nghỉ/đổi ô hoặc mất lịch sử đo cũ. Giữ nguyên cơ chế tạo lại phiên khi đọc map, xóa phiên, tải lại trang, đổi kết nối/profile hoặc thay đổi cấu hình khi bắt đầu lại; không lưu khóa vĩnh viễn ngoài phiên. Giữ mọi gate ECU, giới hạn xung, xác minh/rollback, FRAM và PB14. Không đổi firmware.
- QA: compile JS; hai cửa sổ mới khóa, nhiều AFR lệch vẫn giữ ✓✓, cập nhật AFR, loại đề xuất cũ, reset lịch sử, ô khác vẫn canh, mở khóa thủ công và canh lại, ô review và chế độ chỉ đọc. Đối chiếu thuật toán và transaction gốc không đổi. Chưa thử ECU/Bluefy thật; BENCH/DYNO ONLY.

## PB17 — CELLLOCK / AFR CLUSTER200 / POST1 / BLE500
- Đồng bộ file ECU_TL_V365_CELLLOCK_AFR_CLUSTER200_POST1_BLE500_TUNER.html (thuật toán AFR CRC32 7FFC6DE6): cụm AFR đông nhất ±3% trong 200 ms theo timestamp ECU, tối thiểu 2 ADC mới, 1 cửa sổ trước chỉnh và 1 cửa sổ xác minh sau chỉnh, khóa cứng độc lập khi đạt đích, chốt RAM và xác nhận FRAM nền riêng. Dung sai BLE 500 ms không nới cửa sổ AFR 200 ms hoặc deadline ATBEGIN 450 ms. Giữ yêu cầu firmware ATPIPE có CELLFREE1.
- Đồng bộ Cài đặt, mặc định gain 100%, sai số ±0,20 AFR, tăng/giảm 10%, PA0 0 V=10 AFR và 3,230 V=20 AFR, dead time 1 ms, delay 50 ms, settle 100 ms; đồng hồ chính lấy PA0 hiệu chuẩn, hết hạn 2 s. Không đổi firmware.
- Giữ mobile.js/css, cache DOM theo ô, khóa chỉnh tay PB16, bảo vệ ECU và xác nhận giao dịch. Bổ sung kiểm tra mẫu LIVE mới/sequence khi đổi ô, chỉ commit khi còn đúng ô hợp lệ, giữ review với phản hồi thực sự không an toàn 3 lần như PB16, không khóa với phản hồi chưa cải thiện thông thường. Chưa thử ECU/Bluefy thật; kiểm tra Wideband, sao lưu map trước khi thử bàn/dyno.
- QA: CRC nguồn, compile JS, cụm ±3%, mẫu lạc/trùng/thưa/đổi lượt, khóa 1 cửa sổ, giữ khóa khi drift, ô khác, biên sai số, chỉ đọc, review, POST1 đúng/sai chiều, đổi ô 200 ms; đối chiếu 3 khối protocol/transport/calc, DOM IDs, khóa chỉnh tay và Cài đặt.

## PB18 — Cố định cỡ ô A1
- Map cảm ứng và AFR/xăng dùng cỡ A1 mặc định, bỏ nút chọn A1–A4 và không khôi phục cỡ ô cũ. Desktop giữ bố cục map thường tự thích ứng; AFR dùng chế độ Toàn bảng. Giữ SỐ 1–4, LIVE, quét, bàn phím, đọc/ghi và Auto Tune. Không sửa firmware hoặc giao thức ECU.

## PB20 — Responsive mobile
- A1 remains the baseline, with CSS-only bounded sizing by viewport width and height; no manual size selector. Adaptive telemetry grid for fuel/ignition compensation and AE; full text wraps rather than ellipsizes. Other diagnostics stay hidden by default and are available via the existing LIVE+ menu; AFR retains its existing LIVE toggle. Mobile mode includes wider touch/foldable displays. Scroll fallback keeps map controls reachable on short screens. Safe-area-aware menu/keypad. No ECU protocol, firmware, calibration values or tune algorithm changes.

## PB21 — Tuner chung Exciter 150 + Vario 150
- Cùng một địa chỉ https://letan99vl.github.io/App-tuner-ECU-TL/ cho cả hai xe. Bấm Kết nối Bluetooth, tuner thấy ECU nào thì tự mở trang của xe đó. Thêm `?xe=exciter` hoặc `?xe=vario` để mở sẵn một trang.
- Giao diện điện thoại PB20 dùng cho cả hai xe. Ô "Bù xăng tăng tốc" gọn lại, bảng map cao thêm. Nút Xe nằm dưới tên ECU TL. Cập nhật firmware, Cài đặt nâng cao (Vario) nằm trong Menu.
- iPhone: mở bằng Bluefy. Mở nhầm bằng Safari hoặc trong Zalo thì trang tự chỉ cách mở đúng.
- Android: mở bằng Chrome, cài ra màn hình chính được. Đã mở một lần thì mất mạng vẫn mở được; có mạng thì luôn lấy bản mới nhất.
- Mọi thứ nằm trong index.html, không còn mobile.css và mobile.js riêng. Bản PB20 cũ giữ ở thư mục `pb20/`.
- QA: Chrome cảm ứng 360×600, 390×760, 800×360, 820×1100 và WebKit 2.52.6, nối với chương trình ECU thật của cả hai xe chạy giả lập: kết nối, đọc, sửa, lưu, đổi xe, cập nhật firmware Exciter. Chưa thử trên iPhone/Bluefy, điện thoại Android và ECU thật.

## PB22 — Giao diện điện thoại của Vario FIX37D cho cả hai xe
- Phần Vario lấy từ tuner FIX37D (trước là FIX37): một ô GIỚI HẠN RPM duy nhất, bảng Vario nằm trong trang Thiết lập với tên Cài đặt nâng cao.
- Giao diện điện thoại của FIX37D thay cho PB20, dùng cho cả Vario và Exciter: thanh Xăng / Lửa / AFR / Garanti ở dưới, bàn phím số riêng, chọn vùng bằng hai góc, Auto Tune một bảng mỗi lần.
- Dòng trên cùng ghi tên xe đang mở. Đổi xe bằng tay, cập nhật firmware Exciter, cài ra màn hình chính: trong menu ba chấm.
- Đổi so với FIX37D: câu "Đang gửi … ô" hiện trên dòng trạng thái, không che RPM và TPS nữa. Số ngoài giới hạn thì bàn phím ở lại để sửa.
- QA: Chrome cảm ứng 360×600, 390×760, 412×915, 667×375, 800×360, 932×430 và WebKit 2.52.6, nối với chương trình ECU thật của cả hai xe chạy giả lập (Vario FIX37, Exciter R11 và R12): kết nối, đọc, sửa, lưu, giới hạn RPM, đổi map, đổi xe, cập nhật firmware Exciter khi mất Bluetooth. Chưa thử trên iPhone/Bluefy, điện thoại Android và ECU thật.

## PB23 — Chỉnh trên điện thoại nhanh hơn, xoay bằng nút của app
- Chọn vùng luôn bật: chạm một ô, chạm ô chéo là tô vùng; chạm ô khác để bỏ. Không còn nút Vùng.
- Mọi ô số của mọi trang (kể cả Cài đặt nâng cao) dùng bàn phím số của app, số đang có tô sẵn, gõ là thay. Số ngoài giới hạn không nhận và nói rõ khoảng cho phép. Danh sách chọn và câu hỏi xác nhận cũng là của app.
- Mở van garanti lúc nổ / cho thêm gió: nút Bật/Tắt thay cho nhập 0 hoặc 1.
- Nút Số cũ và nút lấy lại số mới ngay dưới map. Hết bước để lùi thì hiện các lần đọc trước (tối đa 8 lần mỗi trang, giữ trên điện thoại), trả cả trang hoặc chỉ vùng đang chọn.
- Nút xoay màn hình trên dòng đầu. App không xoay theo con quay của điện thoại. Màn ngang hiện đủ mọi ô của tất cả map, hàng RPM ghi theo nghìn vòng.
- Sửa từ bản trước: các bảng hiệu chuẩn nhỏ (AFR, ECT, IAT, MAP, TPSdot) trên màn dọc bị dồn số chồng nhau, nay đứng thành từng dòng.
- Còn của trình duyệt: bảng chọn thiết bị Bluetooth, bảng chọn file, câu hỏi khi đóng trang giữa lúc cập nhật firmware.
- QA: Chrome cảm ứng 360×600, 390×760, 412×915; xoay ngang 600×360, 760×390, 840×412, 932×430; WebKit 2.52.6; chương trình ECU thật của hai xe chạy giả lập. Chạm đủ 165 ô của Exciter, 170 ô của Vario và 29 ô của Cài đặt nâng cao. Chưa thử trên điện thoại và ECU thật.

## PB24 — Một nút mũi tên quay lại, nhận app PC giả lập ECU
- Dưới map chỉ còn một nút mũi tên: bấm là lùi một bước của đúng map đang xem, không hiện bảng hay câu báo. Bấm + hoặc − liên tiếp tính là một bước. Nhớ 40 bước cho mỗi map trên điện thoại, còn dùng được sau khi đổi map, đọc lại hoặc kết nối lại. Ô đã bị nơi khác sửa thì không đụng tới.
- Sửa lỗi: trước đây sửa map xăng rồi sang map lửa bấm lùi thì lùi bên map xăng.
- Tìm Bluetooth theo cả mã dịch vụ ECU TL, để thấy app PC giả lập ECU (Windows phát tên của máy tính).

## PB25 — Nút Lưu, tô vùng theo ga, nút chỉnh số nằm bên phải
- Điện thoại: cụm − số + nằm bên phải để bấm bằng một tay, nút bước chỉnh và nút ba chấm qua bên trái.
- Điện thoại: nút Lưu kế nút Ô chạy. Sửa map chỉ nằm trên điện thoại, bấm Lưu mới gửi xuống ECU, ghi luôn cả 4 map nếu có sửa. Nút hiện số ô chưa lưu. Rớt Bluetooth hay lỡ đóng trang thì số chưa lưu vẫn giữ, nối lại và đọc trang đó là hiện lại. Bấm Ngắt kết nối khi còn số chưa lưu thì app hỏi.
- Phần cài đặt (giới hạn tua, nút bật tắt, garanti, cảm biến) vẫn gửi ngay như trước. Bản máy tính vẫn sửa là tự gửi.
- Tô vùng theo ga, cả hai xe, cả điện thoại (nút ba chấm) và máy tính (trên thanh công cụ), ở các trang TPS × RPM. Ga sốc: 1.000 đến 3.000 vòng từ 2 % ga trở lên, 3.500 đến 6.000 vòng khi ga lớn hơn mức chạy đều. Ga chạy đều: từ 3.500 vòng, 2 % đến 14 / 20 / 30 / 40 / 50 % (3.500 / 4.000 / 6.000 / 7.000 / 8.000 vòng). Ga cuối: trên 6.000 vòng, ga lớn hơn mức chạy đều. Hàng 0 % và cột 500 vòng không thuộc vùng nào.
- QA: Chrome cảm ứng 360×640, 390×780, xoay ngang 600×360 đến 932×430, màn máy tính 1280 đến 1920, WebKit 2.52.6, nối với chương trình ECU thật của hai xe chạy giả lập. Chưa thử trên ECU thật.

## PB26 — Nổ garanti 20° / +30 %, bật nhanh bằng tay ga
- Nổ garanti: Nhẹ, Vừa, Mạnh đều đánh lửa 20° sau ĐCT và cộng 30 % xăng. Ba mức chỉ khác số lần bỏ lửa: cứ 6, 5, 4 lần bỏ 1.
- Trang Garanti có ô "Bật nhanh bằng tay ga" và hiện khi chế độ đang bật bằng tay ga. Cần firmware Exciter R13 hoặc Vario FIX38. Với firmware cũ hơn trang báo rõ, các nút khác vẫn dùng được.
- QA: Chrome cảm ứng 390×780 và desktop 1366×768, nối với chương trình ECU thật của cả hai xe chạy trên động cơ giả lập (Exciter R13, Vario FIX38), và với firmware cũ. Chưa thử trên xe thật.

## PB27 — Vòng tròn khi lưu, nút OK, dấu X trên thông báo
- Điện thoại: bấm Lưu thì hiện vòng tròn giữa màn hình kèm số ô đã gửi. Chỉ khi ECU báo đã ghi xong bộ nhớ mới hiện "Đã lưu xong" và nút OK. Lưu lỗi thì ghi rõ lý do, có nút Lưu lại. Áp dụng cả khi ghi map từ file và khi chọn "Lưu vào ECU rồi ngắt".
- Mỗi thông báo có dấu X bên phải, chạm vào thông báo cũng tắt, cả điện thoại lẫn máy tính. Trên điện thoại thông báo nằm dưới dãy nút trên cùng nên không che nút. Bảng tiến độ đọc/ghi map cũng có dấu X khi đã xong hoặc lỗi.
- Trong lúc lưu và ngay sau khi bấm OK, map đứng yên, không tự cuộn về ô đang chạy.
- QA: Chrome cảm ứng 390×780 và 740×360, desktop 1366×768, WebKit 2.52.6, nối với chương trình ECU thật của hai xe chạy giả lập (Exciter R13, Vario FIX38): một ô, 420 ô, map từ file, ECU từ chối, rớt Bluetooth giữa lúc lưu, tắt khóa ngay sau khi hiện OK. Chưa thử trên iPhone và ECU thật.

## PB28 — Bật bằng tay ga dễ hơn
- Trang Garanti ghi cách bật mới của firmware Exciter R14 và Vario FIX39: vặn ga trước hay sau khi bật khóa đều được, giữ 5 giây (garanti) hoặc 10 giây (backfire), thả hết ga rồi đề máy. Trong 20 giây đầu, hụt thì vặn lại.
- ECU chạy firmware cũ hơn thì trang nhắc nạp bản mới.
- QA: điện thoại và máy tính, chương trình ECU thật của hai xe chạy trên động cơ giả lập. Chưa thử trên xe thật.

## PB32

Bù xăng tăng tốc của Exciter giống Vario: còn 3 thanh kéo (tốc độ mở ga, lượng bù, thời gian), giảm đều về 0 với firmware 16 (board A4.19 và R19). Phần Vario không đổi.

## PB31

Nhận thêm ECU Exciter board R19 (firmware 15): cập nhật qua Bluetooth bằng file `.tlfw` của board R19. Tuner tự xem ECU là board cũ A4.19 hay R19, sai file thì báo và không đụng tới ECU. Chữ "PA0" ở phần AFR của Exciter đổi thành "ngõ vào AFR", vì R19 dùng chân khác. Phần Vario không đổi.

## PB30

Bù xăng tăng tốc của Vario còn 3 thanh kéo (tốc độ mở ga, lượng bù, thời gian), giảm đều về 0 với firmware FIX41.

## PB29
- Vario FIX40: đá chống tắt máy, luôn bật, không có cài đặt. Tuner chỉ bỏ dòng "ECU TL không dùng chân chống".
