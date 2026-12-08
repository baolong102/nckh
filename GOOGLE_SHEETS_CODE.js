/**
 * =========================================================================
 * GOOGLE APPS SCRIPT WEBHOOK: TỰ ĐỘNG LƯU ĐÁP ÁN & LOG THỰC NGHIỆM HỌC SINH
 * Ứng dụng: Physics Detective 11 — Chương Điện Trường (Vật lý 11 - GDPT 2018)
 * =========================================================================
 *
 * BẢNG 1: "KetQuaHocSinh_VL11" - Mỗi học sinh 1 dòng:
 *         Họ tên, lớp, trường, tổng điểm (/900), 4 chỉ số Rubric Facione (T1–T4),
 *         tổng thời gian thực nghiệm Canvas, tổng biến kiểm soát đã thử,
 *         và CHI TIẾT ĐÁP ÁN 6 VỤ ÁN ĐIỆN TRƯỜNG.
 *
 * BẢNG 2: "ChiTiet_SPSS_VL11" - Từng dòng item chi tiết để xuất chạy SPSS 26.0.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: 'Hệ thống bận, vui lòng thử lại sau!'
    })).setMimeType(ContentService.MimeType.JSON);
  }

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      ss = SpreadsheetApp.create('NCKH - Du Lieu Hoc Sinh Dien Truong Vat Ly 11');
    }

    var raw = '';
    if (e && e.postData && e.postData.contents) {
      raw = e.postData.contents;
    } else if (e && e.parameter && e.parameter.data) {
      raw = e.parameter.data;
    }
    if (!raw) {
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Không nhận được dữ liệu tải lên'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    var postData = JSON.parse(raw);
    var records = Array.isArray(postData) ? postData : [postData];

    var summaryHeaders = [
      'Mã bản ghi',
      'Thời gian nộp',
      'Họ và tên',
      'Lớp',
      'Trường',
      'Tổng điểm (900)',
      'Số vụ hoàn thành',
      'T1: Phân tích lập luận (%)',
      'T2: Bằng chứng thực nghiệm (%)',
      'T3: Bác bỏ ngụy biện (%)',
      'T4: Tự điều chỉnh nhận thức (%)',
      'Tổng thời gian thực nghiệm (s)',
      'Tổng biến kiểm soát đã thử',
      'Vụ 1: Định luật Coulomb & Điện môi',
      'Vụ 2: Cường độ điện trường E = F/q',
      'Vụ 3: Chồng chất điện trường (Vectơ)',
      'Vụ 4: Công lực điện A = qEd & Lực thế',
      'Vụ 5: Quỹ đạo giọt mực (Parabol)',
      'Vụ 6: Tụ điện & Bảo toàn năng lượng'
    ];

    var sheetSummary = ss.getSheetByName('KetQuaHocSinh_VL11');
    if (!sheetSummary) {
      sheetSummary = ss.insertSheet('KetQuaHocSinh_VL11', 0);
      sheetSummary.appendRow(summaryHeaders);
      sheetSummary.getRange(1, 1, 1, summaryHeaders.length)
        .setBackground('#1e293b')
        .setFontColor('#ffffff')
        .setFontWeight('bold')
        .setHorizontalAlignment('center');
      sheetSummary.setFrozenRows(1);
    } else if (sheetSummary.getLastColumn() < summaryHeaders.length) {
      sheetSummary.getRange(1, 1, 1, summaryHeaders.length).setValues([summaryHeaders]);
    }

    var sheetDetail = ss.getSheetByName('ChiTiet_SPSS_VL11');
    if (!sheetDetail) {
      sheetDetail = ss.insertSheet('ChiTiet_SPSS_VL11');
      var detailHeaders = [
        'Mã bản ghi',
        'Thời gian',
        'Họ tên',
        'Lớp',
        'Trường',
        'Vụ án',
        'Bước điều tra',
        'Mã câu/biến',
        'Nội dung phát biểu / hoạt động',
        'Học sinh chọn',
        'Chuẩn khoa học',
        'Kết quả',
        'Độ tự tin / Ghi chú định lượng'
      ];
      sheetDetail.appendRow(detailHeaders);
      sheetDetail.getRange(1, 1, 1, detailHeaders.length)
        .setBackground('#0f766e')
        .setFontColor('#ffffff')
        .setFontWeight('bold')
        .setHorizontalAlignment('center');
      sheetDetail.setFrozenRows(1);
    }

    var summaryRows = [];
    var detailRows = [];
    var reservedKeys = {
      poeAnswer: true,
      duelRounds: true,
      labVerification: true,
      highlightedTraps: true,
      wrongSegmentsClicked: true,
      wrongHighlightClicks: true,
      lastHighlightedIdx: true,
      fallacyUnmasked: true,
      selfRegAnswer: true
    };

    records.forEach(function (rec) {
      var p = rec.studentProfile || {};
      var f = rec.facione || {};
      var answers = rec.studentAnswers || {};
      var timeStr = rec.completedAt
        ? Utilities.formatDate(new Date(rec.completedAt), 'GMT+7', 'yyyy-MM-dd HH:mm:ss')
        : Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd HH:mm:ss');

      var totalLabSec = 0;
      var totalVarsTested = 0;
      Object.keys(answers).forEach(function (cid) {
        var lv = answers[cid] && answers[cid].labVerification;
        if (lv) {
          totalLabSec += (lv.simDurationSec || 0);
          totalVarsTested += (Array.isArray(lv.testedVars) ? lv.testedVars.length : 0);
        }
      });

      function formatCaseAnswers(caseId) {
        var cData = answers[caseId];
        if (!cData) return 'Chưa tham gia vụ này';

        var lines = [];
        var clsCorrect = 0, clsTotal = 0, clsList = [];
        Object.keys(cData).forEach(function (k) {
          if (reservedKeys[k]) return;
          var item = cData[k];
          if (item && item.chosen) {
            clsTotal++;
            if (item.isCorrect) clsCorrect++;
            var vnType = item.chosen === 'fact' ? 'Sự thật' : (item.chosen === 'opinion' ? 'Ý kiến' : 'Giả thuyết');
            clsList.push(k + ': ' + vnType + ' (' + (item.isCorrect ? '✅' : '❌') + ')');
          }
        });
        if (clsTotal > 0) {
          lines.push('【B1 Phân loại ' + clsCorrect + '/' + clsTotal + '】: ' + clsList.join(' | '));
        }

        if (Array.isArray(cData.highlightedTraps)) {
          lines.push('【B2 Dạ quang】: Khoanh đúng ' + cData.highlightedTraps.length + ' bẫy (Khoanh nhầm: ' + (cData.wrongHighlightClicks || 0) + ')');
        }

        if (cData.poeAnswer) {
          var poe = cData.poeAnswer;
          var lv = cData.labVerification || {};
          lines.push('【B3 POE ' + (poe.isCorrect ? '✅' : '❌') + '】: Tự tin ' + (poe.confidence || 0) + '% | Thực nghiệm: ' + ((lv.testedVars || []).length) + ' biến (' + (lv.simDurationSec || 0) + 's)');
        }

        if (cData.duelRounds) {
          var duelList = [];
          Object.keys(cData.duelRounds).forEach(function (rk) {
            var round = cData.duelRounds[rk];
            if (round) {
              duelList.push('V' + (parseInt(rk, 10) + 1) + ': ' + (round.isCorrect ? '✅' : '❌'));
            }
          });
          if (duelList.length > 0) {
            lines.push('【B4 Socratic】: ' + duelList.join(' | '));
          }
        }

        if (cData.selfRegAnswer) {
          lines.push('【B5 Tự điều chỉnh T4】: ' + (cData.selfRegAnswer.isCorrect ? '✅ Đã chuẩn hóa' : '❌ Chưa chuẩn'));
        }

        return lines.length > 0 ? lines.join('\n') : 'Đã mở nhưng chưa trả lời';
      }

      summaryRows.push([
        rec.id || ('rec_e11_' + Date.now()),
        timeStr,
        p.name || 'Ẩn danh',
        p.className || '-',
        p.schoolName || '-',
        rec.score || 0,
        (rec.solvedCasesCount || 0) + ' / 6',
        f.t1 || 0,
        f.t2 || 0,
        f.t3 || 0,
        f.t4 || 0,
        Number(totalLabSec.toFixed(1)),
        totalVarsTested,
        formatCaseAnswers('case1'),
        formatCaseAnswers('case2'),
        formatCaseAnswers('case3'),
        formatCaseAnswers('case4'),
        formatCaseAnswers('case5'),
        formatCaseAnswers('case6')
      ]);

      Object.keys(answers).forEach(function (caseId) {
        var cData = answers[caseId];
        if (!cData) return;

        Object.keys(cData).forEach(function (k) {
          if (reservedKeys[k]) return;
          var item = cData[k];
          if (item && item.chosen) {
            detailRows.push([
              rec.id || '', timeStr, p.name || '', p.className || '', p.schoolName || '',
              caseId, 'B1: Phân loại', k, item.text || '',
              item.chosen, item.target || '', item.isCorrect ? 'ĐÚNG' : 'SAI', ''
            ]);
          }
        });

        if (cData.poeAnswer) {
          var poe = cData.poeAnswer;
          var lv = cData.labVerification || {};
          detailRows.push([
            rec.id || '', timeStr, p.name || '', p.className || '', p.schoolName || '',
            caseId, 'B3: Dự đoán POE & Thực nghiệm', poe.chosenOptionId || 'POE', poe.chosenText || '',
            poe.chosenOptionId || '', poe.isCorrect ? 'ĐÚNG' : 'SAI', poe.isCorrect ? 'ĐÚNG' : 'SAI',
            'Tự tin ' + (poe.confidence || 0) + '% | ' + ((lv.testedVars || []).join('; ')) + ' (' + (lv.simDurationSec || 0) + 's)'
          ]);
        }

        if (cData.duelRounds) {
          Object.keys(cData.duelRounds).forEach(function (roundKey) {
            var round = cData.duelRounds[roundKey];
            if (round) {
              detailRows.push([
                rec.id || '', timeStr, p.name || '', p.className || '', p.schoolName || '',
                caseId, 'B4: Đối chất Socratic (Vòng ' + (parseInt(roundKey, 10) + 1) + ')',
                round.responseId || '', round.responseText || '',
                round.responseId || '', round.isCorrect ? 'ĐÚNG' : 'SAI', round.isCorrect ? 'ĐÚNG' : 'SAI',
                (round.damage || 0) + ' sát thương'
              ]);
            }
          });
        }
      });
    });

    summaryRows.forEach(function (row) { sheetSummary.appendRow(row); });
    detailRows.forEach(function (row) { sheetDetail.appendRow(row); });

    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Đã lưu thành công kết quả Chương Điện Trường Vật lý 11 vào Google Sheets!',
      count: summaryRows.length
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'active',
    name: 'Physics Detective 11 (Electric Field) - Google Sheets Webhook',
    message: 'Webhook đang hoạt động bình thường và sẵn sàng nhận dữ liệu thực nghiệm Vật lý 11!'
  })).setMimeType(ContentService.MimeType.JSON);
}
