/**
 * Subjects Registry - Quản lý danh mục các môn học
 * Hỗ trợ các môn mặc định (MLN111, MLN122) và các môn do người dùng tự nhập (Import)
 */
(function () {
  'use strict';

  window.SUBJECTS_REGISTRY = {
    getAll() {
      const list = [];
      if (window.SUBJECT_TMDT) list.push(window.SUBJECT_TMDT);
      if (window.SUBJECT_ITE302C) list.push(window.SUBJECT_ITE302C);

      // Nạp các môn tùy chỉnh do người dùng import lưu trong localStorage
      try {
        const custom = JSON.parse(localStorage.getItem('quiz_custom_subjects')) || [];
        custom.forEach(sub => {
          if (sub && sub.id && !list.some(s => s.id === sub.id)) {
            list.push(sub);
          }
        });
      } catch (e) {
        console.error('Error loading custom subjects:', e);
      }

      return list;
    },

    getById(id) {
      const all = this.getAll();
      return all.find(s => s.id === id) || all[0] || null;
    },

    addCustom(subject) {
      try {
        const custom = JSON.parse(localStorage.getItem('quiz_custom_subjects')) || [];
        const existingIdx = custom.findIndex(s => s.id === subject.id);
        if (existingIdx >= 0) {
          custom[existingIdx] = subject;
        } else {
          custom.push(subject);
        }
        localStorage.setItem('quiz_custom_subjects', JSON.stringify(custom));
        return true;
      } catch (e) {
        console.error('Error saving custom subject:', e);
        return false;
      }
    },

    deleteCustom(id) {
      try {
        let custom = JSON.parse(localStorage.getItem('quiz_custom_subjects')) || [];
        custom = custom.filter(s => s.id !== id);
        localStorage.setItem('quiz_custom_subjects', JSON.stringify(custom));
        return true;
      } catch (e) {
        return false;
      }
    }
  };
})();
