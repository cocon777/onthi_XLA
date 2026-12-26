// Mỗi nhóm gồm tên, mã câu, tóm tắt, các trang PDF đối chiếu.
const chapters = [
  [
    'Nhập môn xử lý ảnh',
    'Ảnh số, điểm ảnh và các giai đoạn xử lý ảnh.',
    [
      [
        'Ảnh số và điểm ảnh',
        '1.4 1.8',
        'Ảnh số là một lưới điểm. Tọa độ (x, y) xác định vị trí, còn f(x, y) cho biết cường độ tại đó. Lấy mẫu rời rạc hóa vị trí, lượng tử hóa rời rạc hóa cường độ.',
        'c1:6-8 bg:9 c2:23-25',
      ],
      [
        'Các giai đoạn xử lý ảnh',
        '1.11 1.14',
        'Thu nhận tạo dữ liệu ảnh. Tăng cường giúp nhìn rõ hơn, khôi phục dựa vào mô hình suy giảm. Phân vùng tách đối tượng để biểu diễn và nhận dạng. Nén giúp giảm dung lượng lưu trữ và truyền tải.',
        'c1:27-36 bg:8-11',
      ],
    ],
  ],
  [
    'Cơ bản về ảnh số',
    'Lấy mẫu, lượng tử hóa, ảnh raster và vector.',
    [
      [
        'Biểu diễn và lưu trữ ảnh',
        '1.4 2.3',
        'Raster lưu từng điểm trên lưới, phù hợp với ảnh chụp nhiều sắc độ. Vector lưu các đối tượng hình học, thích hợp cho bản vẽ cần phóng to. Khi so sánh, xét cách lưu, độ phân giải và loại ảnh cần biểu diễn.',
        'bg:13-14 c4:6-12 c2:23-30',
      ],
    ],
  ],
  [
    'Nâng cao chất lượng ảnh',
    'Mức xám, histogram, lọc ảnh và khử nhiễu.',
    [
      [
        'Toán tử điểm và độ sáng',
        '1.8',
        'Mỗi điểm đầu ra chỉ phụ thuộc điểm đầu vào tương ứng. Để đổi độ sáng, cộng một hằng số dương hoặc âm vào mức xám rồi giới hạn kết quả trong khoảng 0 đến L − 1.',
        'c3:10-15 ontap:6',
      ],
      [
        'Biến đổi và làm trơn histogram',
        '3.1 3.2 3.3',
        'Đếm h(g) cho mọi mức xám, cả mức có tần suất 0. Cộng dồn các h(g) có cùng f(g) để được h′. Làm trơn bằng trung bình W cột liên tiếp quanh g. Với W = 3 lấy một cột mỗi bên, W = 5 lấy hai.',
        'c3:23-25 c5:59 bt:6',
      ],
      [
        'Cân bằng tần suất',
        '1.9 3.4 3.5',
        'Tính t(g) = ∑ h(i) với i ≤ g. Slide 33 dùng s = (L′ − 1) × t(g)/N. Lời giải dùng max(0, round(t(g)/(N/L′)) − 1). Ghi rõ công thức đã chọn. Cân bằng lý tưởng khi mọi mức có cùng số điểm ảnh.',
        'c3:32-38 bt:2',
      ],
      [
        'Cửa sổ trượt và lọc không gian',
        '1.10 2.4',
        'Trượt cửa sổ qua từng điểm và tính lại giá trị tâm. Trung bình làm mịn nhưng dễ mờ biên. Trung vị lấy giá trị giữa sau sắp xếp, hợp với nhiễu muối tiêu. Lọc k gần nhất chỉ lấy trung bình k giá trị gần mức xám tâm nhất.',
        'c3:44-49 c3:51-60 bt:2-3',
      ],
      [
        'Mô hình nhiễu và khôi phục ảnh',
        '1.11',
        'Mô hình g′ = h ∗ g + η mô tả ảnh quan sát từ ảnh gốc g, tác động của hệ h và nhiễu cộng η. Nhận biết dạng nhiễu để chọn cách khôi phục. Câu này còn hỏi về biên trực tiếp.',
        'c3:63-73 c5:10-13',
      ],
    ],
  ],
  [
    'Hệ màu và kỹ thuật in',
    'RGB, CMY, HSV, nửa cường độ và khuếch tán lỗi.',
    [
      [
        'Mô hình màu và phối màu',
        '1.1 1.2 2.1 2.2',
        'Mỗi màu là một điểm trong không gian màu. Màn hình cộng ánh sáng đỏ, lục, lam (RGB). Mực in cyan, magenta, vàng (CMY) hấp thụ ánh sáng. Với RGB trong [0, 1], C = 1 − R, M = 1 − G, Y = 1 − B.',
        'c4:27-33 ontap:9-10',
      ],
      [
        'HSV và HSL',
        '1.3',
        'Tách sắc màu khỏi độ sáng giúp chọn màu trực quan. H là sắc độ, S là độ bão hòa. V là Value trong HSV, L là Lightness trong HSL. Slide dùng HSI, trong đó I là cường độ.',
        'ontap:4 c4:34-38',
      ],
      [
        'In nửa cường độ',
        '1.5 1.6',
        'Máy in chỉ có mực đen vẫn tạo cảm giác nhiều mức xám bằng mật độ hoặc kích thước chấm. Khuếch tán lỗi chuyển phần sai lệch sang điểm kế tiếp, giúp giữ độ sáng trung bình cục bộ.',
        'c4:40-46 c4:52-55',
      ],
      [
        'Khuếch tán lỗi',
        '1.7 3.6 3.7',
        'Quét từng dòng từ trái sang phải. Đặt u = I − e trước, so u với 127 để chọn b bằng 0 hoặc 255, rồi tính e = b − u. Đầu dòng mới đặt lại e = 0 theo bài giải. Bản hai chiều chia lỗi cho nhiều điểm chưa xét để giảm vệt dọc.',
        'c4:54-61 giai:29',
      ],
    ],
  ],
  [
    'Biên và phân vùng ảnh',
    'Gradient, Canny, tách ngưỡng và tách hợp.',
    [
      [
        'Biên trực tiếp, gián tiếp và nhiễu',
        '1.11 1.12 1.13',
        'Biên thường gồm các điểm biến thiên mạnh nối thành đường. Nhiễu dễ xuất hiện rời rạc. Tìm biên trực tiếp bằng đạo hàm mức xám, hoặc gián tiếp bằng cách phân vùng trước rồi lấy ranh giới giữa các vùng.',
        'c5:3-12 bg:44-45 ontap:7-8',
      ],
      [
        'Gradient, Prewitt, Sobel và Laplace',
        '2.5 2.6 4.1 4.2 4.3 4.4',
        '[−1, 1] lấy sai phân hai điểm kề. Prewitt dùng trọng số 1, Sobel nhấn mạnh hàng hoặc cột giữa bằng 2. Tính riêng Gx, Gy rồi ghép theo đề. Để lấy biên, xét ngưỡng trên độ lớn gradient hoặc điểm đổi dấu của Laplace.',
        'c5:13-24 c5:26-29 c3:47-49 bt:5-6',
      ],
      [
        'Phát hiện biên Canny',
        '2.7',
        'Làm mịn Gaussian → tính độ lớn và hướng gradient → giữ cực đại theo hướng gradient để làm mảnh biên → dùng hai ngưỡng, giữ biên yếu nối với biên mạnh.',
        'c5:37-47',
      ],
      [
        'Tách ngưỡng tối ưu Otsu',
        '4.5 4.6',
        'Chuẩn hóa h(i) thành pᵢ. Tính P và m tích lũy đến k, mG là trung bình toàn ảnh. Chọn k cực đại hóa (mG × P − m)² / [P(1 − P)] với 0 < P < 1. Nếu có nhiều cực đại bằng nhau, lấy trung bình các k đó.',
        'c5:62-67 bt:6',
      ],
      [
        'Đẳng liệu và đối xứng nền',
        '2.8 4.7 4.8',
        'Đẳng liệu chia hai nhóm theo T, cập nhật T bằng trung bình hai mức xám trung bình của nhóm rồi lặp đến ổn định. Với nền lớn và đối xứng, tìm đỉnh m, dùng tần suất tích lũy để xác định mức a theo tỷ lệ đề cho rồi lấy T = 2m − a.',
        'c5:68-71 bt:7',
      ],
      [
        'Thuật toán tam giác',
        '2.9',
        'Nối đỉnh chính với đầu mút phía đuôi histogram. Chọn mức xám có khoảng cách vuông góc đến đường nối lớn nhất. Hợp khi một đỉnh trội che lấp đỉnh nhỏ, tránh dùng khi có nhiều đỉnh rõ.',
        'c5:72 bt:7',
      ],
      [
        'Cây tứ phân và tách hợp vùng',
        '2.10',
        'Chọn tiêu chuẩn đồng nhất như độ lệch chuẩn mức xám. Tách miền chưa đạt thành bốn phần. Hợp hai miền kề nếu miền chung đạt chuẩn. Dừng khi không thể tách hoặc hợp thêm.',
        'c5:78-85',
      ],
    ],
  ],
  [
    'Nén ảnh',
    'RLC, mã Huffman, từ điển LZW và chuẩn JPEG.',
    [
      [
        'Dư thừa dữ liệu và RLC',
        '1.14 2.15',
        'Nén giảm dữ liệu dư thừa để tiết kiệm lưu trữ và băng thông. Ảnh có thể chấp nhận mất một phần chi tiết. RLC thay mỗi dãy giá trị giống nhau bằng giá trị và độ dài, nên có thể làm tăng dung lượng nếu các loạt quá ngắn.',
        'c6:3-13 bg:96-97',
      ],
      [
        'Mã hóa Huffman',
        '3.8 3.9',
        'Mỗi khối 2×2 là một ký hiệu. Đếm số lần xuất hiện, ghép hai nút có tần suất nhỏ nhất và lặp đến khi còn một nút. Gán 0 và 1 cho hai nhánh, đọc từ gốc đến lá. Tổng bit bằng ∑ tần suất × độ dài mã.',
        'c6:14-20 bg:97-99 bt:3',
      ],
      [
        'Từ điển LZW',
        '4.9',
        'Quét các cặp bit theo hàng. Khởi tạo 00, 01, 10, 11 với mã 0, 1, 2, 3. Kéo dài chuỗi đang có khi còn trong từ điển. Khi gặp chuỗi mới, xuất mã chuỗi cũ, thêm chuỗi mới từ mã 4 rồi tiếp tục với ký hiệu vừa đọc.',
        'c6:21-28 bg:99-102 bt:3',
      ],
      [
        'Biến đổi cosin và JPEG',
        '2.16',
        'Chia ảnh thành khối 8×8. DCT tập trung năng lượng vào ít hệ số tần số thấp. Lượng tử hóa chia rồi làm tròn, gây mất thông tin. Đọc zigzag và mã hóa entropy để giảm dung lượng.',
        'c6:41-51 bg:105-107 bt:3-5',
      ],
    ],
  ],
  [
    'Xử lý ảnh hình thái',
    'Phần tử cấu trúc, phép co và phép giãn ảnh.',
    [
      [
        'Phép co và phép giãn',
        '3.10 3.11',
        'Đặt tâm phần tử B lần lượt tại từng điểm. Theo quy ước trong lời giải, phép co giữ 1 khi mọi ô 1 của B đều khớp với X (fits). Phép giãn cho 1 khi có ít nhất một ô 1 chạm X (hits). Chú ý hướng của B ở câu 3.11.',
        'c7:5-11 c7:19-25 bt:8',
      ],
    ],
  ],
  [
    'Nhận dạng ảnh',
    'Phân cụm, phân lớp và mạng nơron.',
    [
      [
        'K-means và K láng giềng',
        '2.11 2.12',
        'K-means phân cụm bằng cách gán điểm về tâm gần nhất rồi cập nhật trung bình mỗi cụm đến khi ổn định. Việc chọn K và tâm ban đầu ảnh hưởng kết quả. K-NN phân lớp điểm mới bằng phiếu đa số của K mẫu đã gán nhãn gần nhất.',
        'bg:88 giai:16-18',
      ],
      [
        'Hopfield và Kohonen',
        '2.13 2.14',
        'Hopfield là mạng hồi tiếp lưu mẫu, cập nhật trạng thái cho đến khi ổn định để gợi lại mẫu. Kohonen là bản đồ tự tổ chức (SOM), chọn nơron thắng và cập nhật cả lân cận để các đầu vào tương tự nằm gần nhau trên lưới.',
        'bg:91-95 ontap:16-17',
      ],
    ],
  ],
]
const notes = {
  1.11: 'Bản giải PTIT tách ý biên trực tiếp thành câu 1.12 ở trang 7–8. Bản Ôn cuối kỳ trang 7 trình bày cả hai ý của câu 1.11.',
  1.12: 'Đọc tiếp trang 8 để xem phần trả lời về biên gián tiếp.',
  2.7: 'Slide 37 gộp độ lớn và hướng thành một bước nên có 4 bước. Bản giải tách thành 5 bước và chưa kết luận bước nào quan trọng nhất.',
  2.16: 'Khi giải thích nguyên nhân mất thông tin, xem kỹ bước lượng tử hóa ở slide 48–50.',
  3.3: 'Bảng giải trang 23 ghi h(0) = 5 và h(1) = 4. Đếm từ ma trận đề được h(0) = 4, h(1) = 5 và h(7) = 0. Dùng đủ 10 cột trước khi làm trơn.',
  3.4: 'Lời giải và slide 33 dùng hai công thức ánh xạ khác nhau. Cần thống nhất cách tính trước khi so ma trận.',
  3.5: 'Trang 28 ghi f(4) = 5 nhưng ma trận kết quả thay 4 bằng 4. Hãy kiểm tra lại bảng ánh xạ.',
  3.6: 'Phần đề trong bản giải bắt đầu cuối trang 28. Các bước tính bắt đầu ở trang 29.',
  3.7: 'Bản giải chỉ nêu ma trận kết quả. Xem cách truyền lỗi từng bước ở trang 29.',
  3.9: 'Bản giải viết tắt bảng mã. Dùng cách dựng cây ở câu 3.8 trang 31 để hoàn thiện.',
  4.1: 'Phần giải dừng ở hai ma trận. Xem cách tách biên cho ý c ở slide chương 5, trang 20–24 và 26–29.',
  4.2: 'Phần giải dừng ở hai ma trận. Xem cách tách biên cho ý c ở slide chương 5, trang 20–24 và 26–29.',
  4.3: 'Lời giải chủ yếu ghi các ma trận. Khi so sánh, chú ý dải giá trị 14 trong ảnh I₂ làm chênh lệch mức xám tăng.',
  4.4: 'Lời giải chủ yếu ghi các ma trận. So sánh đáp ứng tại đường phân cách giữa hai vùng mức 5 và 3 khi thêm dải mức 14.',
  4.5: 'Khi xét ngưỡng, bỏ qua trường hợp một nhóm rỗng. Ý b áp dụng quy tắc nhiều cực đại ở slide chương 5, trang 64.',
  4.6: 'Với ý b, xem quy tắc nhiều cực đại ở slide chương 5, trang 64.',
  4.7: 'Ý c nằm đầu trang 10 của đề. Bản giải tính ngưỡng nhưng chưa giải thích đầy đủ cách chọn phương pháp.',
  4.8: 'Bản giải thiếu bộ 91%. Ở bộ 88%, ý a dùng h(7) = 120 thay vì 250 trong đề. Xem phép tính theo cả hai bộ đề trong mục Kiến thức.',
  4.9: 'Dùng mã 0 đến 3 theo đề. Trang 49 ghi nhầm 0 đến 2 và trang 50 chỉ gợi ý cách giải mã.',
}
const ends = {
  1.2: 3,
  1.4: 4,
  1.6: 5,
  '1.10': 7,
  1.11: 8,
  1.12: 8,
  1.14: 9,
  2.2: 10,
  2.4: 12,
  2.5: 13,
  2.6: 14,
  2.11: 17,
  2.12: 18,
  2.13: 19,
  2.14: 20,
  2.16: 21,
  3.1: 22,
  3.2: 23,
  3.3: 25,
  3.4: 27,
  3.5: 28,
  3.6: 30,
  3.8: 32,
  3.9: 33,
  4.1: 36,
  4.2: 38,
  4.3: 41,
  4.4: 44,
  4.6: 47,
  4.7: 48,
  4.8: 49,
  4.9: 50,
}

// Các phép tính bổ sung chỉ dùng số liệu trong đề và quy tắc nêu ở tài liệu dẫn kèm.
function quickCheck(id) {
  const results = []
  const hist = [4, 5, 6, 6, 4, 4, 4, 0, 1, 2]
  if (['3.1', '3.2', '3.3'].includes(id)) {
    results.push('Từ 36 điểm ảnh ở trang 4, h(0…9) = [' + hist.join(', ') + '].')
    if (id === '3.3') {
      for (const w of [3, 5]) {
        const k = (w - 1) / 2
        const sums = hist.map((_, i) => hist.slice(Math.max(0, i - k), i + k + 1).reduce((a, b) => a + b, 0))
        results.push('W = ' + w + ' → [' + sums.join(', ') + '] / ' + w + '.')
      }
      results.push('Dùng 0 cho các cột ngoài dải, giữ nguyên phân số trước khi làm tròn.')
    } else {
      const output = {}
      hist.forEach((count, g) => {
        const key = Math.abs(id === '3.1' ? g - 4 : 2 * g - 9)
        output[key] = (output[key] || 0) + count
      })
      results.push(
        'Các mức mới [' +
          Object.keys(output).join(', ') +
          '] có tần suất tương ứng [' +
          Object.values(output).join(', ') +
          '].',
      )
    }
  }
  if (id === '3.4' || id === '3.5') {
    const h = id === '3.4' ? [5, 11, 7, 7, 5, 1] : [2, 3, 3, 7, 16, 5]
    let sum = 0
    const cumulative = h.map((n) => (sum += n))
    results.push('Tích lũy t(g) = [' + cumulative.join(', ') + '].')
    results.push(
      'Theo slide 33, làm tròn 5t(g)/36 được [' +
        cumulative.map((t) => Math.round((5 * t) / 36)).join(', ') +
        '].',
    )
    results.push(
      'Theo công thức ở trang 26 bản giải, max(0, round(t(g)/6) − 1) cho [' +
        cumulative.map((t) => Math.max(0, Math.round(t / 6) - 1)).join(', ') +
        ']. Hai mức khác nhau cùng ánh xạ về một mức nên ảnh chưa cân bằng lý tưởng.',
    )
  }
  if (id === '3.6' || id === '3.7') {
    const rows =
      id === '3.6'
        ? [
            [1, 23, 156, 22, 45],
            [133, 13, 12, 12, 212],
            [12, 232, 127, 32, 21],
          ]
        : [
            [11, 23, 156, 2, 45],
            [12, 133, 32, 12, 112],
            [12, 232, 127, 32, 128],
          ]
    results.push(
      'Theo ma trận kết quả ở trang 29, chọn 255 khi u ≥ 127. Điểm cuối hàng thứ hai của câu 3.6 có u đúng bằng 127.',
    )
    rows.forEach((row, index) => {
      let error = 0
      const u = [],
        output = []
      for (const pixel of row) {
        const adjusted = pixel - error
        const bit = adjusted >= 127 ? 255 : 0
        u.push(adjusted)
        output.push(bit)
        error = bit - adjusted
      }
      results.push('Hàng ' + (index + 1) + ' · u = [' + u.join(', ') + '] → b = [' + output.join(', ') + '].')
    })
  }
  if (id === '4.5' || id === '4.6') {
    const h = id === '4.5' ? [1, 7, 15, 8, 6, 5, 3, 1, 1, 1] : [1, 9, 17, 6, 4, 5, 3, 1, 1, 1]
    const mean = h.reduce((s, n, i) => s + i * n, 0) / 48
    let count = 0,
      total = 0
    const values = h.slice(0, -1).map((n, i) => {
      count += n
      total += i * n
      const p = count / 48
      return (mean * p - total / 48) ** 2 / (p * (1 - p))
    })
    results.push('Với 48 điểm, h(0…9) = [' + h.join(', ') + '].')
    results.push(
      'Theo slide 64, phương sai giữa hai nhóm cho k từ 0 đến 8 lần lượt là ' +
        values.map((v) => v.toLocaleString('vi-VN', { maximumFractionDigits: 2 })).join(' · ') +
        '.',
    )
    results.push(
      'Đạt cực đại ở k = ' +
        values.indexOf(Math.max(...values)) +
        '. Với k = 9, nhóm thứ hai rỗng nên không xét.',
    )
  }
  if (id === '4.9') {
    const blocks = '10 00 11 00 11 10 01 11 11 00 11 01 01 11 10 00'.split(' ')
    const dict = ['00', '01', '10', '11'],
      codes = []
    let buffer = ''
    for (const pair of blocks) {
      if (dict.includes(buffer + pair)) buffer += pair
      else {
        codes.push(dict.indexOf(buffer))
        dict.push(buffer + pair)
        buffer = pair
      }
    }
    codes.push(dict.indexOf(buffer))
    results.push('Đọc theo hàng được ' + blocks.join(' ') + '.')
    results.push('Dãy mã đầu ra là ' + codes.join(' · ') + '.')
    results.push(
      'Khi giải mã, ghép chuỗi trước với cặp bit đầu tiên của chuỗi hiện tại để thêm mục mới. Mã 4, 5, 6 lần lượt ứng với ' +
        dict.slice(4, 7).join(', ') +
        '.',
    )
  }
  if (id === '4.8' || id === '4.7') {
    const samples =
      id === '4.8'
        ? [
            [91, [13, 45, 33, 22, 22, 36, 47, 43, 32, 13], [2, 3, 4, 5, 7, 12, 47, 11, 8, 2]],
            [88, [20, 40, 30, 50, 70, 60, 120, 250, 100, 20], [39, 45, 53, 72, 40, 112, 25, 34, 23, 13]],
          ]
        : [[88, [27, 45, 33, 22, 22, 36, 45, 34, 23, 13], [2, 3, 4, 5, 7, 8, 12, 47, 10, 2]]]
    results.push(
      'Đẳng liệu bắt đầu ở T₀ = 5 như bản giải. Với đối xứng nền, nếu không có mức đạt đúng tỷ lệ, ở đây chọn mức đầu tiên đạt hoặc vượt tỷ lệ yêu cầu.',
    )
    for (const [percent, h, j] of samples) {
      const mean = (accept) =>
        h.reduce((s, n, i) => s + (accept(i) ? n * i : 0), 0) /
        h.reduce((s, n, i) => s + (accept(i) ? n : 0), 0)
      const ts = [5]
      for (let k = 0; k < 12; k++) {
        const last = ts.at(-1)
        const t = (mean((i) => i <= last) + mean((i) => i > last)) / 2
        ts.push(t)
        if (last === t) break
      }
      const m = j.indexOf(Math.max(...j)),
        total = j.reduce((a, b) => a + b)
      let sum = 0
      const a = j.findIndex((n) => (sum += n) * 100 >= total * percent)
      results.push(
        'Bộ ' +
          percent +
          '% · Đẳng liệu cho dãy ' +
          ts.map((t) => t.toLocaleString('vi-VN', { maximumFractionDigits: 2 })).join(' → ') +
          '. Nhóm thấp gồm các mức từ 0 đến ' +
          Math.floor(ts.at(-1)) +
          '.',
      )
      results.push(
        'Đối xứng nền có đỉnh m = ' +
          m +
          '. Tích lũy đạt ' +
          sum +
          '/' +
          total +
          ' ở a = ' +
          a +
          ', nên T = 2 × ' +
          m +
          ' − ' +
          a +
          ' = ' +
          (2 * m - a) +
          '.',
      )
    }
  }
  return results.length
    ? '<div class="checks"><strong>Kiểm tra nhanh từ dữ liệu đề</strong><small>Kết quả tính trên trang để đối chiếu với lời giải tham khảo.</small>' +
        results.map((s) => '<p>' + s + '</p>').join('') +
        '</div>'
    : ''
}
