// 언어 순서: [ko, en, vi, zh]
window.LANGS = [
  { code: 'ko', label: '한국어', speech: 'ko-KR' },
  { code: 'en', label: 'English', speech: 'en-US' },
  { code: 'vi', label: 'Tiếng Việt', speech: 'vi-VN' },
  { code: 'zh', label: '中文', speech: 'zh-CN' }
];

window.UI = {
  prev: ['← 이전', '← Previous', '← Trước', '← 上一步'],
  next: ['다음 →', 'Next →', 'Sau →', '下一步 →'],
  attach: ['첨부자료', 'Attachments', 'Tài liệu đính kèm', '附件'],
  attachXlsx: ['매뉴얼 PDF 내려받기', 'Download manual PDF', 'Tải sổ tay PDF', '下载手册 PDF'],
  detail: ['상세보기', 'Show details', 'Xem chi tiết', '查看详情'],
  hide: ['접기', 'Hide details', 'Thu gọn', '收起'],
  fullVideo: ['전체 영상 (한국어 음성)', 'Full video (Korean voice)', 'Video đầy đủ (giọng Hàn)', '完整视频（韩语语音）'],
  siteTitle: ['작업 매뉴얼', 'Work manuals', 'Hướng dẫn công việc', '作业手册'],
  siteSub: ['신한세라믹 생산1팀', 'Shinhan Ceramic Production Team 1', 'Shinhan Ceramic Tổ sản xuất 1', '申韩陶瓷 生产1组'],
  homeHead: ['어떤 작업을 볼까요?', 'Which job do you want to see?', 'Bạn muốn xem công việc nào?', '想查看哪项作业？'],
  steps: ['단계', 'steps', 'bước', '步'],
  step: ['단계', 'Step', 'Bước', '第'],
  back: ['← 목록으로', '← All manuals', '← Danh sách', '← 返回列表'],
  listen: ['소리로 듣기', 'Listen', 'Nghe đọc', '语音朗读'],
  qr: ['QR 보기', 'Show QR', 'Xem mã QR', '查看二维码'],
  qrHide: ['QR 닫기', 'Hide QR', 'Ẩn mã QR', '关闭二维码'],
  qrCap: ['휴대폰으로 찍으면 이 사이트가 열립니다.', 'Scan with your phone to open this site.', 'Quét bằng điện thoại để mở trang này.', '用手机扫描即可打开本网站。'],
  qrSave: ['QR 이미지 저장', 'Save QR image', 'Lưu ảnh mã QR', '保存二维码图片'],
  sound: ['소리 켜기/끄기', 'Sound on/off', 'Bật/tắt âm thanh', '声音开关'],
  soundOn: ['소리 켬', 'Sound on', 'Có tiếng', '声音开'],
  soundOff: ['소리 끔', 'Sound off', 'Tắt tiếng', '声音关'],
  smaller: ['글자 작게', 'Smaller text', 'Chữ nhỏ', '缩小文字'],
  larger: ['글자 크게', 'Larger text', 'Chữ lớn', '放大文字'],
  dark: ['어두운 화면', 'Dark', 'Nền tối', '深色'],
  light: ['밝은 화면', 'Light', 'Nền sáng', '浅色'],
  blocked: ['소리가 막혔습니다. 화면을 한 번 누르면 나옵니다.', 'Sound is blocked. Tap the screen once to play.', 'Âm thanh bị chặn. Chạm vào màn hình một lần để phát.', '声音被阻止，点击一下屏幕即可播放。'],
  stop: ['멈추기', 'Stop', 'Dừng', '停止'],
  confirm: ['현장 확인 필요', 'Confirm on site', 'Cần xác nhận tại hiện trường', '需现场确认'],
  noVoice: ['이 기기에서는 이 언어의 음성을 지원하지 않아요.', 'This device has no voice for this language.', 'Thiết bị này không có giọng đọc cho ngôn ngữ này.', '此设备不支持该语言的语音。'],
  videoNote: ['영상 속 한글 문구는 번역되지 않아요.', 'Korean text inside the video is not translated.', 'Chữ Hàn trong video không được dịch.', '视频中的韩文文字没有翻译。'],
  checklist: ['마지막 체크리스트', 'Final checklist', 'Danh sách kiểm tra cuối', '最后的检查清单'],
  reviewNote: ['번역은 현장 담당자 확인 후 사용하세요.', 'Have a person who knows the job check the translation before use.', 'Hãy nhờ người nắm rõ công việc kiểm tra bản dịch trước khi dùng.', '翻译请经现场负责人确认后再使用。'],
  clipLoop: ['영상은 반복 재생돼요', 'The clip repeats', 'Video phát lặp lại', '视频会循环播放']
};

window.MANUALS = [
  {
    id: 'cnc',
    cover: 'cnc/step8.jpg',
    title: ['CNC 선반 예열 운전', 'CNC lathe warm-up run', 'Chạy khởi động máy tiện CNC', 'CNC车床预热运行'],
    desc: ['아침에 기계를 깨우고 준비운동을 시키는 순서입니다. 원점복귀 후 예열 프로그램을 돌립니다.',
           'Wake the machine and warm it up before work: home return first, then run the warm-up program.',
           'Đánh thức máy và cho chạy khởi động trước khi làm việc: về điểm gốc trước, rồi chạy chương trình khởi động.',
           '作业前唤醒机床并预热：先回原点，再运行预热程序。'],
    audioPrefix: 'ko_cnc', mediaDir: 'cnc/step', mediaKind: 'clip',
    steps: [
      { t: ['비상정지 해제', 'Release the emergency stop', 'Nhả nút dừng khẩn cấp', '解除急停'],
        l: [['빨간 비상정지 버튼을 돌려서 푼다.', 'Turn the red emergency stop button to release it.', 'Xoay nút dừng khẩn cấp màu đỏ để nhả ra.', '旋转红色急停按钮将其复位。']] },
      { t: ['경고 해제', 'Clear the warning', 'Xóa cảnh báo', '清除警报'], warn: true,
        l: [['조작판 버튼을 눌러 경고 화면을 없앤다.', 'Press a button on the control panel to clear the warning screen.', 'Nhấn nút trên bảng điều khiển để tắt màn hình cảnh báo.', '按操作面板上的按钮，消除警报画面。']] },
      { t: ['모드 선택', 'Select the mode', 'Chọn chế độ', '选择模式'], warn: true,
        l: [['왼쪽 위 돌림 스위치를 원점복귀 모드로 돌린다.', 'Turn the rotary switch at the upper left to the home-return mode.', 'Xoay công tắc xoay phía trên bên trái sang chế độ về điểm gốc.', '将左上方的旋钮转到回原点模式。']] },
      { t: ['원점복귀 시작', 'Start homing', 'Bắt đầu về điểm gốc', '开始回原点'],
        l: [['초록색 CYCLE START 버튼을 누른다.', 'Press the green CYCLE START button.', 'Nhấn nút CYCLE START màu xanh lá.', '按下绿色的 CYCLE START（循环启动）按钮。']] },
      { t: ['원점복귀 진행', 'Wait for homing', 'Chờ về điểm gốc', '等待回原点'],
        l: [['X·Y·Z 숫자가 모두 0.000이 될 때까지 기다린다.', 'Wait until the X, Y and Z numbers all show 0.000.', 'Chờ đến khi các số X, Y, Z đều hiện 0.000.', '等到 X、Y、Z 的数字全部变为 0.000。']] },
      { t: ['자동 모드', 'Switch to AUTO', 'Chuyển sang AUTO', '切换到自动'],
        l: [['돌림 스위치를 AUTO(자동)로 돌린다.', 'Turn the rotary switch to AUTO.', 'Xoay công tắc xoay sang AUTO (tự động).', '将旋钮转到 AUTO（自动）。']] },
      { t: ['프로그램 선택', 'Select the program', 'Chọn chương trình', '选择程序'],
        l: [['프로그램 목록에서 WARMIN-1을 선택한다.', 'Select WARMIN-1 from the program list.', 'Chọn WARMIN-1 trong danh sách chương trình.', '在程序列表中选择 WARMIN-1。']] },
      { t: ['화면 복귀', 'Back to the position screen', 'Quay lại màn hình tọa độ', '返回坐标画面'],
        l: [['좌표(숫자) 화면으로 돌아온다.', 'Return to the position (numbers) screen.', 'Quay lại màn hình tọa độ (các con số).', '返回坐标（数字）画面。']] },
      { t: ['운전 시작', 'Start the run', 'Bắt đầu chạy', '开始运行'],
        l: [['초록색 CYCLE START 버튼을 누른다.', 'Press the green CYCLE START button.', 'Nhấn nút CYCLE START màu xanh lá.', '按下绿色的 CYCLE START（循环启动）按钮。']] },
      { t: ['예열 운전', 'Warm-up run', 'Chạy khởi động', '预热运行'],
        l: [['자동 운전이 끝날 때까지 화면을 확인한다.', 'Watch the screen until the automatic run ends.', 'Theo dõi màn hình cho đến khi chạy tự động kết thúc.', '观察画面，直到自动运行结束。']] },
      { t: ['운전 종료', 'Finished', 'Kết thúc', '运行结束'],
        l: [['프로그램 마지막 줄(M99)에서 멈추면 끝난다.', 'When the program stops at its last line (M99), it is done.', 'Khi chương trình dừng ở dòng cuối (M99) là xong.', '程序在最后一行（M99）停止即表示完成。']] }
    ]
  },
  {
    id: 'prod',
    cover: 'prod/s2.jpg',
    title: ['생산입력 업무', 'Production entry', 'Nhập sản xuất', '生产录入'],
    desc: ['조립생산관리표를 보고 ERP에 생산실적을 입력하는 방법입니다. 모두 다섯 단계입니다.',
           'How to enter production results in the ERP from the assembly production sheet. Five steps in total.',
           'Cách nhập kết quả sản xuất vào ERP từ phiếu quản lý sản xuất lắp ráp. Có tất cả năm bước.',
           '根据组装生产管理表，在 ERP 中录入生产实绩的方法。共五个步骤。'],
    audioPrefix: 'ko_prod', mediaDir: 'prod/s', mediaKind: 'clip', audioStart: 0, mediaStart: 0, korNote: true,
    steps: [
      { t: ['시작: 관리표 확인', 'Start: read the sheet', 'Bắt đầu: xem phiếu', '开始：查看管理表'],
        l: [['조립 생산실적을 ERP에 입력하는 방법입니다. 순서는 모두 다섯 단계입니다.', 'This shows how to enter assembly production results in the ERP. There are five steps in total.', 'Đây là cách nhập kết quả sản xuất lắp ráp vào ERP. Có tất cả năm bước.', '这是将组装生产实绩录入 ERP 的方法。共分五个步骤。'],
            ['먼저 조립생산관리표를 봅니다. 작업일자, 작업자, 품목명, 작업수량, LOT 번호, 작업시간을 확인합니다.', 'First, look at the assembly production sheet (조립생산관리표). Check the work date, worker, item name, work quantity, LOT number and work time.', 'Trước tiên, xem phiếu quản lý sản xuất lắp ráp (조립생산관리표). Kiểm tra ngày làm việc, người làm, tên hàng, số lượng, số LOT và thời gian làm việc.', '首先查看组装生产管理表（조립생산관리표）。确认作业日期、作业人员、品名、作业数量、LOT 编号和作业时间。']] },
      { t: ['1단계 재고 확인', 'Step 1: Check stock', 'Bước 1: Kiểm tra tồn kho', '第1步：确认库存'],
        l: [['품번을 넣고 조회해서 04조립창고에 재고가 있는지 봅니다.', 'Enter the part number, search, and check whether warehouse 04 Assembly (04조립창고) has stock.', 'Nhập mã hàng, tra cứu và xem kho 04 Lắp ráp (04조립창고) có tồn kho không.', '输入品号并查询，查看04组装仓库（04조립창고）是否有库存。'],
            ['04조립창고 재고가 작업수량보다 적으면, 21CD검사완료창고에서 04조립창고로 이동입력을 합니다.', 'If the stock in 04 Assembly is less than the work quantity, enter a transfer from warehouse 21CD Inspection Completed (21CD검사완료창고) to 04 Assembly.', 'Nếu tồn kho 04 Lắp ráp ít hơn số lượng làm việc, nhập chuyển kho từ kho 21CD Đã kiểm tra xong (21CD검사완료창고) sang 04 Lắp ráp.', '如果04组装仓库的库存少于作业数量，就从21CD检验完成仓库（21CD검사완료창고）向04组装仓库录入移库。'],
            ['출고창고와 입고창고를 고르고, 이동일은 관리표 작업일자로 맞춥니다.', 'Select the issuing and receiving warehouses, and set the transfer date to the work date on the sheet.', 'Chọn kho xuất và kho nhập, đặt ngày chuyển kho trùng với ngày làm việc trên phiếu.', '选择出库仓库和入库仓库，并将移库日期设为管理表上的作业日期。'],
            ['품목과 이동수량을 넣고, 이동구분은 정상품으로 선택한 뒤 저장합니다.', 'Enter the item and transfer quantity, choose Normal product (정상품) as the transfer type, then save.', 'Nhập mặt hàng và số lượng chuyển, chọn loại chuyển là hàng bình thường (정상품), rồi lưu.', '输入品目和移库数量，移库类型选择“正常品（정상품）”，然后保存。']] },
      { t: ['2단계 작업지시 입력', 'Step 2: Enter the work order', 'Bước 2: Nhập lệnh sản xuất', '第2步：录入作业指示'],
        l: [['작업지시입력입니다. 작업지시일은 작업일자로, 워크센터는 조립내수인지 확인합니다.', 'This is Work order entry (작업지시입력). Set the work order date to the work date, and check that the work center is Assembly Domestic (조립내수).', 'Đây là màn hình Nhập lệnh sản xuất (작업지시입력). Đặt ngày lệnh là ngày làm việc và kiểm tra trung tâm làm việc là Lắp ráp nội địa (조립내수).', '这是作业指示录入（작업지시입력）。作业指示日设为作业日期，并确认工作中心是“组装内销（조립내수）”。'],
            ['제품번호를 넣으면 제품명이 채워집니다. 오른쪽에서 지시수량, 시간을 넣고 작업구분은 추가작업입니다.', 'When you enter the product number, the product name fills in. On the right, enter the ordered quantity and time; the work type is Additional work (추가작업).', 'Nhập số sản phẩm thì tên sản phẩm tự điền. Ở bên phải, nhập số lượng chỉ thị và thời gian; loại công việc là Công việc bổ sung (추가작업).', '输入产品号后，产品名会自动填入。在右侧输入指示数量和时间，作业类型为“追加作业（추가작업）”。'],
            ['관리표의 한 줄이 작업지시 한 건입니다. 줄마다 제품번호, 지시수량, 시간, 작업자를 입력합니다.', 'One line on the sheet is one work order. For each line, enter the product number, ordered quantity, time and worker.', 'Mỗi dòng trên phiếu là một lệnh sản xuất. Với mỗi dòng, nhập số sản phẩm, số lượng chỉ thị, thời gian và người làm.', '管理表上的一行就是一条作业指示。每一行都要录入产品号、指示数量、时间和作业人员。'],
            ['모두 입력했으면 저장합니다. 저장하면 작업지시번호가 부여됩니다.', 'When everything is entered, save. Saving assigns a work order number.', 'Nhập xong thì lưu. Khi lưu, hệ thống sẽ cấp số lệnh sản xuất.', '全部录入后保存。保存后会生成作业指示号。']] },
      { t: ['3단계 작업지시 조회', 'Step 3: Look up the work orders', 'Bước 3: Tra cứu lệnh sản xuất', '第3步：查询作业指示'],
        l: [['작업지시조회입니다. 조회해서 진행수량이 0인 건을 체크하고, 생산실적입력을 누릅니다.', 'This is Work order inquiry (작업지시조회). Search, tick the orders whose progress quantity (진행수량) is 0, and press Production result entry (생산실적입력).', 'Đây là màn hình Tra cứu lệnh sản xuất (작업지시조회). Tra cứu, đánh dấu các dòng có số lượng đang tiến hành (진행수량) bằng 0, rồi bấm Nhập kết quả sản xuất (생산실적입력).', '这是作业指示查询（작업지시조회）。查询后勾选进行数量（진행수량）为0的记录，然后点击“生产实绩录入（생산실적입력）”。']] },
      { t: ['4단계 생산실적 입력', 'Step 4: Enter the production result', 'Bước 4: Nhập kết quả sản xuất', '第4步：录入生产实绩'],
        l: [['작업일, 생산수량, 양품수량, 불량수량을 관리표와 맞춰 봅니다.', 'Compare the work date, production quantity, good quantity and defect quantity with the sheet.', 'Đối chiếu ngày làm việc, số lượng sản xuất, số lượng đạt và số lượng lỗi với phiếu.', '将作业日、生产数量、良品数量、不良数量与管理表核对。'],
            ['시간과 작업자를 확인하고 LOT 번호를 넣습니다. 소요자재조회, 투입처리를 누른 뒤 저장합니다.', 'Check the time and worker, and enter the LOT number. Press Required materials (소요자재조회) and Input processing (투입처리), then save.', 'Kiểm tra thời gian và người làm, nhập số LOT. Bấm Tra cứu vật tư cần thiết (소요자재조회) và Xử lý nhập vật tư (투입처리), rồi lưu.', '确认时间和作业人员，输入 LOT 编号。点击“所需材料查询（소요자재조회）”和“投入处理（투입처리）”后保存。'],
            ['자재 탭에서 소요수량만큼 투입수량이 채워졌는지 확인합니다.', 'On the Materials tab, check that the input quantity is filled in up to the required quantity.', 'Ở thẻ Vật tư, kiểm tra số lượng nhập đã được điền đủ bằng số lượng cần thiết.', '在“材料”标签页中，确认投入数量已按所需数量填满。'],
            ['검사량관리표에 불량이 있으면, 불량수는 불량수량에 넣고 불량 내용에서 폐기 부품과 수량을 읽습니다.', 'If the inspection quantity sheet (검사량관리표) shows defects, enter the count in the defect quantity, and read the scrapped part and quantity from the defect description.', 'Nếu phiếu quản lý số lượng kiểm tra (검사량관리표) có lỗi, nhập số lỗi vào số lượng lỗi và đọc linh kiện bị hủy cùng số lượng trong phần nội dung lỗi.', '如果检查量管理表（검사량관리표）上有不良，把不良数填入不良数量，并从不良内容中读出报废的零件和数量。'],
            ['재작업이나 교체는 폐기와 구분합니다. 폐기한 부품은 투입수량을 폐기 수량만큼 더 넣습니다.', 'Keep rework and replacement separate from scrap. For scrapped parts, add the scrapped quantity to the input quantity.', 'Làm lại hoặc thay thế phải tách riêng với hủy bỏ. Với linh kiện bị hủy, cộng thêm số lượng hủy vào số lượng nhập.', '返工或更换要与报废区分开。对于报废的零件，投入数量要再加上报废数量。'],
            ['소요수량 1,473에 세라믹 폐기 5개면 투입수량은 1,478, 비고에는 불량5입니다. 하우징 폐기 1개는 1,474에 불량1입니다.', 'Example: with a required quantity of 1,473 and 5 scrapped ceramic parts, the input quantity is 1,478 and the remark says 불량5 (defect 5). One scrapped housing: 1,474 and 불량1.', 'Ví dụ: số lượng cần 1,473 và hủy 5 chi tiết gốm thì số lượng nhập là 1,478, ghi chú là 불량5 (lỗi 5). Hủy 1 vỏ (housing): 1,474 và 불량1.', '例：所需数量1,473，陶瓷报废5个，则投入数量为1,478，备注填“불량5”（不良5）。外壳（housing）报废1个：1,474，备注“불량1”。'],
            ['목록에 없는 자재는 줄을 추가합니다. 여러 건도 같은 방식으로 건마다 수량, 시간, 작업자, LOT를 확인하고 저장합니다.', 'For a material not on the list, add a row. For several orders, do the same for each one: check the quantity, time, worker and LOT, then save.', 'Vật tư không có trong danh sách thì thêm một dòng. Với nhiều lệnh, làm tương tự cho từng lệnh: kiểm tra số lượng, thời gian, người làm, LOT rồi lưu.', '清单中没有的材料，添加一行。有多条记录时也用同样的方法，逐条确认数量、时间、作业人员和 LOT 后保存。']] },
      { t: ['5단계 최종검사', 'Step 5: Final inspection', 'Bước 5: Kiểm tra cuối cùng', '第5步：最终检验'],
        l: [['작업일을 넣고 검사구분을 미검사로 조회한 뒤, 건을 체크하고 검사일괄처리를 누릅니다.', 'Enter the work date, search with the inspection type set to Not inspected (미검사), tick the orders, and press Batch inspection (검사일괄처리).', 'Nhập ngày làm việc, tra cứu với loại kiểm tra là Chưa kiểm tra (미검사), đánh dấu các dòng và bấm Xử lý kiểm tra hàng loạt (검사일괄처리).', '输入作业日期，检验类型选“未检验（미검사）”查询，勾选记录后点击“检验批量处理（검사일괄처리）”。'],
            ['합격수량을 확인하고, 검사결과는 합격, 검사자와 검사일을 넣습니다.', 'Check the passed quantity, set the inspection result to Pass (합격), and enter the inspector and inspection date.', 'Kiểm tra số lượng đạt, đặt kết quả kiểm tra là Đạt (합격), rồi nhập người kiểm tra và ngày kiểm tra.', '确认合格数量，检验结果选“合格（합격）”，并输入检验人和检验日期。'],
            ['입력이 끝나면 저장합니다. 저장하면 최종검사 처리가 끝납니다.', 'When done, save. Saving completes the final inspection.', 'Nhập xong thì lưu. Lưu xong là hoàn tất kiểm tra cuối cùng.', '录入完成后保存。保存后最终检验处理就完成了。']] },
      { t: ['마지막 점검', 'Final check', 'Kiểm tra lần cuối', '最后检查'], checklist: true,
        l: [['마지막으로 체크리스트로 건수와 미검사 건을 점검하세요. 재고가 부족하면 보고 후 처리를 요청합니다.', 'Finally, use the checklist to check the number of orders and any uninspected ones. If stock is short, report it and ask for it to be handled.', 'Cuối cùng, dùng danh sách kiểm tra để rà số lượng dòng và các dòng chưa kiểm tra. Nếu thiếu tồn kho, hãy báo cáo rồi nhờ xử lý.', '最后，用检查清单核对记录条数和未检验的记录。库存不足时，先报告，再请求处理。']],
        items: [
          [['건수 일치', 'Order count matches', 'Số dòng khớp', '条数一致'], ['관리표 장수·줄 수 = 작업지시조회 건수', 'Sheets and lines on the sheet = number of orders in Work order inquiry', 'Số tờ·số dòng trên phiếu = số dòng trong Tra cứu lệnh sản xuất', '管理表的张数·行数 = 作业指示查询的条数']],
          [['진행수량', 'Progress quantity', 'Số lượng đang tiến hành', '进行数量'], ['작업지시조회에서 0으로 남은 건이 없는지', 'No orders are left at 0 in Work order inquiry', 'Không còn dòng nào ở mức 0 trong Tra cứu lệnh sản xuất', '作业指示查询中没有仍为0的记录']],
          [['자재 투입', 'Material input', 'Nhập vật tư', '材料投入'], ['소요자재조회·투입처리가 되었는지', 'Required materials and Input processing were done', 'Đã thực hiện Tra cứu vật tư cần thiết và Xử lý nhập vật tư', '已完成所需材料查询和投入处理']],
          [['불량·폐기', 'Defects and scrap', 'Lỗi và hủy', '不良·报废'], ['검사량관리표 불량 내용이 불량수량·자재 비고("불량N")에 반영됐는지', 'Defects from the inspection sheet are reflected in the defect quantity and the material remark ("불량N")', 'Nội dung lỗi trên phiếu kiểm tra đã được phản ánh vào số lượng lỗi và ghi chú vật tư ("불량N")', '检查量管理表上的不良内容已反映到不良数量和材料备注（“불량N”）中']],
          [['미검사 건', 'Uninspected orders', 'Dòng chưa kiểm tra', '未检验记录'], ['최종검사의뢰조회 "미검사"에 남은 건이 없는지', 'No orders remain as "Not inspected" (미검사) in Final inspection request inquiry', 'Không còn dòng nào ở trạng thái "미검사" (chưa kiểm tra) trong Tra cứu yêu cầu kiểm tra cuối', '最终检验委托查询中没有剩余的“未检验（미검사）”记录']],
          [['재고 부족', 'Stock shortage', 'Thiếu tồn kho', '库存不足'], ['기타입고·출고는 직접 하지 않고 담당 임원께 보고 → 담당자 처리', 'Do not do Other receipt/issue yourself. Report to the responsible director → the person in charge handles it', 'Không tự làm Nhập/Xuất khác. Báo cáo cho giám đốc phụ trách → người phụ trách xử lý', '不要自己做其他入库/出库。向负责的理事汇报 → 由负责人处理']]
        ] }
    ]
  },
  {
    id: 'press',
    cover: 'press/p5.jpg',
    title: ['다마카와 20톤 프레스', 'Tamakawa 20-ton press', 'Máy ép Tamakawa 20 tấn', 'Tamakawa 20吨压机'],
    desc: ['1~4호기 공통 작업입니다. 안전보호구 착용부터 제품 적재까지 순서대로 봅니다.',
           'Common work for presses 1–4, from putting on safety gear to stacking the products.',
           'Công việc chung cho máy 1–4, từ mang đồ bảo hộ đến xếp sản phẩm.',
           '1~4号机通用作业，从穿戴防护用品到产品码放，按顺序查看。'],
    audioPrefix: 'ko_press', mediaDir: 'press/p', mediaKind: 'clip', audioStart: 1, mediaStart: 1, korNote: true,
    steps: [
 {
  "t": [
   "안전보호구 착용",
   "Put on safety gear",
   "Mang đồ bảo hộ",
   "穿戴安全防护用品"
  ],
  "l": [
   [
    "작업 시작 전, 보호구 세 가지를 모두 착용하세요.",
    "Before starting work, put on all three pieces of protective gear.",
    "Trước khi bắt đầu làm việc, hãy mang đủ cả ba loại đồ bảo hộ.",
    "开始作业前，请穿戴全部三种防护用品。"
   ],
   [
    "안전화, 마스크, 소음 방지용 이어플러그입니다.",
    "They are safety shoes, a mask, and noise-reducing earplugs.",
    "Gồm giày bảo hộ, khẩu trang và nút bịt tai chống ồn.",
    "分别是安全鞋、口罩和防噪音耳塞。"
   ]
  ]
 },
 {
  "t": [
   "세타와 지주 준비",
   "Prepare setters and posts",
   "Chuẩn bị tấm đỡ và trụ đỡ",
   "准备承烧板和支柱"
  ],
  "l": [
   [
    "작업 시작 전, 지정된 세타와 지주를 준비하세요.",
    "Before starting work, prepare the designated setters (세타, setter plates) and support posts (지주).",
    "Trước khi bắt đầu, chuẩn bị tấm đỡ (세타, setter) và trụ đỡ (지주) được chỉ định.",
    "开始作业前，准备好指定的承烧板（세타）和支柱（지주）。"
   ],
   [
    "작업할 품목에 맞는 지주를 준비하세요.",
    "Prepare the posts that match the product you will work on.",
    "Chuẩn bị trụ đỡ phù hợp với mặt hàng sẽ làm.",
    "准备与所作业品目相符的支柱。"
   ],
   [
    "지주 상자는 2단으로, 위아래 상자의 모서리를 맞춰 쌓으세요.",
    "Stack the post boxes two high, lining up the corners of the upper and lower boxes.",
    "Xếp hộp trụ đỡ thành 2 tầng, căn các góc của hộp trên và hộp dưới cho khớp nhau.",
    "支柱箱码放两层，上下箱子的边角要对齐。"
   ]
  ]
 },
 {
  "t": [
   "원료 투입",
   "Load the raw material",
   "Cho nguyên liệu vào",
   "投入原料"
  ],
  "l": [
   [
    "작업 시작 전, 지정된 원료를 투입하세요.",
    "Before starting work, load the designated raw material into the hopper.",
    "Trước khi bắt đầu, cho nguyên liệu được chỉ định vào phễu.",
    "开始作业前，把指定的原料投入料斗。"
   ]
  ]
 },
 {
  "t": [
   "가동 전 확인",
   "Checks before starting",
   "Kiểm tra trước khi chạy",
   "开机前检查"
  ],
  "l": [
   [
    "프레스 가동 전, 작업등을 켜 주세요.",
    "Before starting the press, turn on the work light.",
    "Trước khi chạy máy ép, hãy bật đèn làm việc.",
    "启动压机前，请打开工作灯。"
   ],
   [
    "금형 치핑 방지용 스펀지를 치워 주세요.",
    "Remove the sponge that protects the mold from chipping.",
    "Lấy miếng xốp chống mẻ khuôn ra.",
    "请取走防止模具崩边的海绵。"
   ]
  ]
 },
 {
  "t": [
   "조작반으로 수동 가동",
   "Manual start from the control panel",
   "Chạy thủ công từ bảng điều khiển",
   "在操作面板上手动启动"
  ],
  "l": [
   [
    "조작반 전체에서 버튼 위치를 확인하세요.",
    "Check where each button is on the whole control panel.",
    "Xem vị trí các nút trên toàn bộ bảng điều khiển.",
    "先查看整个操作面板上各按钮的位置。"
   ],
   [
    "조작 전원은 키 스위치를 ON 위치로 합니다.",
    "For control power, turn the key switch to ON.",
    "Nguồn điều khiển: xoay công tắc chìa khóa sang vị trí ON.",
    "操作电源：将钥匙开关转到 ON 位置。"
   ],
   [
    "초록색 MOTOR ON 버튼을 누르세요.",
    "Press the green MOTOR ON button.",
    "Nhấn nút MOTOR ON màu xanh lá.",
    "按下绿色的 MOTOR ON 按钮。"
   ],
   [
    "초록색 표시등이 켜졌는지 확인하세요.",
    "Check that the green indicator light is on.",
    "Kiểm tra đèn báo màu xanh lá đã sáng.",
    "确认绿色指示灯已亮起。"
   ],
   [
    "첫 가동은 수동입니다. 선택 스위치는 촌동 위치입니다.",
    "The first run is manual. Set the selector switch to the inching position (촌동).",
    "Lần chạy đầu là thủ công. Công tắc chọn đặt ở vị trí chạy nhích (촌동).",
    "第一次运行为手动。选择开关放在点动位置（촌동）。"
   ],
   [
    "가동 버튼의 표기는 클러치 ON입니다.",
    "The start button is labeled Clutch ON.",
    "Nút chạy được ghi là Clutch ON.",
    "启动按钮上标注的是“离合器 ON”（Clutch ON）。"
   ]
  ]
 },
 {
  "t": [
   "충진 확인과 3타 성형",
   "Check filling and press 3 shots",
   "Kiểm tra nạp liệu và ép 3 lần",
   "确认填充并成型3次"
  ],
  "l": [
   [
    "가동 후 충진 상태에서 잠시 멈추고, 원료가 제대로 차는지 확인해 주세요.",
    "After starting, pause at the filling position and check that the material fills the mold properly.",
    "Sau khi chạy, dừng lại ở trạng thái nạp liệu và kiểm tra nguyên liệu có đầy khuôn đúng không.",
    "启动后，在填充状态下暂停一下，确认原料是否填充到位。"
   ],
   [
    "3타를 성형해 주세요. 초도 제품은 버려 주세요.",
    "Press 3 shots (3타). Discard these first products.",
    "Ép 3 lần (3타). Bỏ các sản phẩm đầu tiên này.",
    "成型3次（3타）。头几件产品要丢弃。"
   ]
  ]
 },
 {
  "t": [
   "성형품 3개 측정",
   "Measure 3 pressed parts",
   "Đo 3 sản phẩm đã ép",
   "测量3个成型品"
  ],
  "l": [
   [
    "제품 3개를 성형한 뒤, 측정 다이로 가져와 주세요.",
    "After pressing 3 products, take them to the measuring station.",
    "Sau khi ép 3 sản phẩm, mang chúng đến bàn đo.",
    "成型3个产品后，把它们拿到测量台。"
   ],
   [
    "품목별 측정 항목은 작업사양서에서 확인합니다.",
    "Check the measurement items for each product in the work specification sheet (작업사양서).",
    "Xem các hạng mục cần đo của từng mặt hàng trong bản yêu cầu công việc (작업사양서).",
    "各品目的测量项目请在作业规格书（작업사양서）中确认。"
   ],
   [
    "작업사양서를 보고, 중량과 두께 등을 측정해 주세요.",
    "Following the specification sheet, measure the weight, thickness and so on.",
    "Theo bản yêu cầu công việc, đo khối lượng, độ dày và các hạng mục khác.",
    "对照作业规格书，测量重量和厚度等。"
   ],
   [
    "제품을 하나씩 저울에 올려 중량을 확인해 주세요.",
    "Put the products on the scale one at a time and check the weight.",
    "Đặt từng sản phẩm lên cân và kiểm tra khối lượng.",
    "把产品逐个放到秤上，确认重量。"
   ],
   [
    "마이크로미터로 제품의 두께를 측정하세요.",
    "Measure the thickness of the product with a micrometer.",
    "Đo độ dày sản phẩm bằng panme.",
    "用千分尺测量产品的厚度。"
   ],
   [
    "예를 들어 두께가 7.187 mm이고, 이 품목의 작업사양서 기준은 7.18~7.20 mm입니다.",
    "For example, the thickness is 7.187 mm, and the standard in this product's specification sheet is 7.18 to 7.20 mm.",
    "Ví dụ, độ dày là 7,187 mm, và tiêu chuẩn trong bản yêu cầu công việc của mặt hàng này là 7,18 đến 7,20 mm.",
    "例如，厚度为7.187 mm，该品目作业规格书的标准是7.18~7.20 mm。"
   ],
   [
    "측정값은 작업사양서 기준과 비교해 주세요.",
    "Compare the measured values with the standard in the specification sheet.",
    "So sánh giá trị đo với tiêu chuẩn trong bản yêu cầu công việc.",
    "把测量值与作业规格书的标准进行比较。"
   ]
  ]
 },
 {
  "t": [
   "공구 사용 전 안전 확인",
   "Safety check before using tools",
   "Kiểm tra an toàn trước khi dùng dụng cụ",
   "使用工具前的安全确认"
  ],
  "l": [
   [
    "동력을 차단하고, 잠금과 표지를 확인하세요.",
    "Cut the power, and check the lock and the warning tag.",
    "Ngắt nguồn điện, và kiểm tra khóa cùng biển cảnh báo.",
    "切断动力，并确认锁定和警示标识。"
   ],
   [
    "공구를 사용하기 전에 잔류 에너지를 처리하고, 설비가 움직이지 않는지 확인하세요.",
    "Before using a tool, release any residual energy and check that the equipment is not moving.",
    "Trước khi dùng dụng cụ, xử lý năng lượng dư và kiểm tra thiết bị không chuyển động.",
    "使用工具前，先处理残余能量，并确认设备不会动。"
   ],
   [
    "담당자가 현장 절차에 따라 확인합니다.",
    "The person in charge confirms this following the on-site procedure.",
    "Người phụ trách xác nhận theo quy trình tại hiện trường.",
    "由负责人按现场程序进行确认。"
   ],
   [
    "확인을 마친 뒤 공구를 사용합니다.",
    "Use the tool only after the check is finished.",
    "Chỉ dùng dụng cụ sau khi đã kiểm tra xong.",
    "确认完毕后才可使用工具。"
   ]
  ]
 },
 {
  "t": [
   "두께·충진 조절부",
   "Thickness and filling adjusters",
   "Bộ chỉnh độ dày và nạp liệu",
   "厚度·填充调节部"
  ],
  "l": [
   [
    "두께 조절부는 프레스 앞쪽에 있습니다. 육각렌치 위치와, 두께 조절 핸들이 연결되는 축이 보입니다.",
    "The thickness adjuster is at the front of the press. You can see where the hex key goes and the shaft the thickness handle connects to.",
    "Bộ chỉnh độ dày nằm ở phía trước máy ép. Có thể thấy vị trí cắm cờ lê lục giác và trục nối với tay chỉnh độ dày.",
    "厚度调节部在压机前面。可以看到内六角扳手的位置，以及厚度调节手轮连接的轴。"
   ],
   [
    "충진 조절부는 프레스 옆쪽에 있고, 현장 표기는 '중량 조정'입니다.",
    "The filling adjuster is on the side of the press, labeled “중량 조정” (weight adjustment) on site.",
    "Bộ chỉnh nạp liệu nằm ở bên hông máy ép, được ghi tại hiện trường là “중량 조정” (chỉnh khối lượng).",
    "填充调节部在压机侧面，现场标注为“중량 조정”（重量调整）。"
   ],
   [
    "육각렌치 위치와, 충진 조절 핸들이 연결되는 위치, 숫자 표시창이 있습니다.",
    "It has the hex key position, the point where the filling handle connects, and a number display.",
    "Có vị trí cờ lê lục giác, chỗ nối tay chỉnh nạp liệu và màn hình hiển thị số.",
    "这里有内六角扳手位置、填充调节手轮连接处和数字显示窗。"
   ],
   [
    "조절한 뒤에는 다시 측정해서 작업사양서 기준과 비교합니다.",
    "After adjusting, measure again and compare with the standard in the specification sheet.",
    "Sau khi chỉnh, đo lại và so sánh với tiêu chuẩn trong bản yêu cầu công việc.",
    "调节后重新测量，并与作业规格书的标准比较。"
   ]
  ]
 },
 {
  "t": [
   "INK 테스트와 체크시트",
   "INK test and check sheet",
   "Thử INK và phiếu kiểm tra",
   "INK测试和检查表"
  ],
  "l": [
   [
    "체크시트를 작성하기 전에, INK 테스트를 진행해 주세요.",
    "Before filling in the check sheet, do the INK test.",
    "Trước khi điền phiếu kiểm tra, hãy làm thử INK.",
    "填写检查表之前，请先做 INK 测试。"
   ],
   [
    "INK 테스트 결과를 판단하기 어렵다면, 조반장을 불러 도움을 받으세요.",
    "If you can't judge the INK test result, call Team Leader Jo (조반장) for help.",
    "Nếu khó đánh giá kết quả thử INK, hãy gọi tổ trưởng Jo (조반장) giúp đỡ.",
    "如果难以判断 INK 测试结果，请叫组长（조반장）来帮忙。"
   ],
   [
    "측정 데이터를 체크시트에 작성해 주세요.",
    "Write the measured data on the check sheet.",
    "Ghi dữ liệu đo vào phiếu kiểm tra.",
    "把测量数据填写到检查表上。"
   ],
   [
    "체크시트는 1시간에 1번 기록해 주세요.",
    "Record the check sheet once an hour.",
    "Ghi phiếu kiểm tra mỗi giờ một lần.",
    "检查表每小时记录一次。"
   ],
   [
    "작업 중에는 10~15분마다 측정하세요.",
    "During work, measure every 10 to 15 minutes.",
    "Trong lúc làm việc, đo cứ 10 đến 15 phút một lần.",
    "作业期间每隔10~15分钟测量一次。"
   ],
   [
    "품목별 검사 기준은 작업사양서에서 확인하세요.",
    "Check the inspection standard for each product in the specification sheet.",
    "Xem tiêu chuẩn kiểm tra của từng mặt hàng trong bản yêu cầu công việc.",
    "各品目的检验标准请在作业规格书中确认。"
   ],
   [
    "기준을 벗어나거나 판정이 어려울 때는 작업을 멈추고 조반장에게 확인하세요.",
    "If a result is outside the standard or hard to judge, stop work and ask Team Leader Jo (조반장).",
    "Khi kết quả vượt tiêu chuẩn hoặc khó đánh giá, hãy dừng làm việc và hỏi tổ trưởng Jo (조반장).",
    "结果超出标准或难以判断时，请停止作业，向组长（조반장）确认。"
   ]
  ]
 },
 {
  "t": [
   "자동 가동과 컨베이어",
   "Automatic run and conveyor",
   "Chạy tự động và băng tải",
   "自动运行和输送带"
  ],
  "l": [
   [
    "제품 측정을 마치면 프레스 자리로 돌아와 주세요.",
    "When you finish measuring, return to the press.",
    "Đo xong thì quay lại vị trí máy ép.",
    "测量完成后，回到压机的位置。"
   ],
   [
    "컨베이어 에어샤워를 켜고, 풍량을 적정 수준으로 맞춰 주세요.",
    "Turn on the conveyor air shower and set the airflow to a suitable level.",
    "Bật vòi khí (air shower) của băng tải và chỉnh lưu lượng gió ở mức phù hợp.",
    "打开输送带风淋，把风量调到合适的程度。"
   ],
   [
    "컨베이어를 가동해 주세요.",
    "Start the conveyor.",
    "Cho băng tải chạy.",
    "启动输送带。"
   ],
   [
    "프레스의 수동 모드를 자동으로 바꾼 뒤, 가동해 주세요.",
    "Switch the press from manual mode to automatic, then start it.",
    "Chuyển máy ép từ chế độ thủ công sang tự động, rồi cho chạy.",
    "把压机的手动模式切换为自动，然后启动。"
   ],
   [
    "첫 3타까지, 제품 밀어내기와 반전기가 제대로 작동하는지 확인해 주세요.",
    "For the first 3 shots, check that the product pusher and the flipper work properly.",
    "Trong 3 lần ép đầu, kiểm tra bộ đẩy sản phẩm và bộ lật có hoạt động đúng không.",
    "前3次成型期间，确认产品推出装置和翻转器是否正常工作。"
   ]
  ]
 },
 {
  "t": [
   "제품 적재",
   "Stacking the products",
   "Xếp sản phẩm",
   "产品码放"
  ],
  "l": [
   [
    "맨 아래에는 크랙이나 흠이 없는 A급 새 세타를 반드시 사용해 주세요.",
    "At the very bottom, always use a new grade-A setter with no cracks or flaws.",
    "Lớp dưới cùng bắt buộc dùng tấm đỡ (세타) mới loại A, không nứt, không có vết.",
    "最下面必须使用没有裂纹和瑕疵的A级新承烧板（세타）。"
   ],
   [
    "제품을 옮길 때는 부딪치지 않도록 조심히 다뤄 주세요. 충격을 주면 치핑 불량이 생길 수 있습니다.",
    "Handle the products carefully so they don't knock together. A shock can cause chipping defects.",
    "Khi di chuyển sản phẩm, hãy cẩn thận để không va đập. Va chạm có thể gây lỗi mẻ cạnh (chipping).",
    "搬运产品时请小心，避免碰撞。受到冲击可能产生崩边（치핑）不良。"
   ],
   [
    "제품은 서로 겹치지 않도록 세타 위에 가지런히 놓아 주세요.",
    "Place the products neatly on the setter so they don't overlap.",
    "Đặt sản phẩm ngay ngắn trên tấm đỡ, không để chồng lên nhau.",
    "产品要整齐地摆放在承烧板上，不要互相重叠。"
   ],
   [
    "한 층에 적당량을 적재하면, 지주를 받치고 그 위에 다음 세타를 올려 주세요.",
    "When one layer has enough products, set the support posts and put the next setter on top.",
    "Khi đã xếp đủ số lượng một tầng, đặt trụ đỡ rồi đặt tấm đỡ tiếp theo lên trên.",
    "一层码放适当数量后，放上支柱，再在上面放下一块承烧板。"
   ],
   [
    "윗 세타가 지주에 고르게 얹혔는지 확인해 주세요.",
    "Check that the upper setter sits evenly on the posts.",
    "Kiểm tra tấm đỡ phía trên có nằm đều trên các trụ không.",
    "请确认上面的承烧板均匀地落在支柱上。"
   ]
  ]
 }
]
  }
];

window.TEAM_IDS = ["cnc", "press"];
