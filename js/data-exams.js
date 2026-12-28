(function () {
  window.COG11 = window.COG11 || {};
  window.COG11.MCQ_BANK = window.COG11.MCQ_BANK || [];
  window.COG11.OPEN_BANK = window.COG11.OPEN_BANK || [];

  // MEB Konu-Soru Dağılım Tablosu Uyumlu 8 Yazılı Sınav Senaryosu (1. ve 2. Dönem, Senaryo 1–4)
  // Her senaryoda puan toplamı tam olarak 100 puandır.
  window.COG11.MEB_SCENARIOS = [
    {
      id: 'sc-1-1',
      semester: 1,
      scenarioNo: 1,
      title: '1. Dönem 1. Yazılı — MEB Senaryo 1',
      scope: '1. ve 2. Ünite (Temel & Analiz)',
      units: ['unite-1', 'unite-2'],
      items: [
        { id: 'o1-1', points: 20 },
        { id: 'o1-2', points: 15 },
        { id: 'o1-3', points: 15 },
        { id: 'o2-1', points: 20 },
        { id: 'o2-2', points: 15 },
        { id: 'o2-4', points: 15 }
      ]
    },
    {
      id: 'sc-1-2',
      semester: 1,
      scenarioNo: 2,
      title: '1. Dönem 1. Yazılı — MEB Senaryo 2',
      scope: '1. ve 2. Ünite (Kapsamlı Vaka & CBS)',
      units: ['unite-1', 'unite-2'],
      items: [
        { id: 'o1-1', points: 15 },
        { id: 'o1-3', points: 15 },
        { id: 'o1-4', points: 15 },
        { id: 'o1-5', points: 10 },
        { id: 'o2-2', points: 15 },
        { id: 'o2-3', points: 15 },
        { id: 'o2-5', points: 15 }
      ]
    },
    {
      id: 'sc-1-3',
      semester: 1,
      scenarioNo: 3,
      title: '1. Dönem 2. Yazılı — MEB Senaryo 3',
      scope: '1., 2., 3. ve 4. Ünite',
      units: ['unite-1', 'unite-2', 'unite-3', 'unite-4'],
      items: [
        { id: 'o1-4', points: 15 },
        { id: 'o2-3', points: 15 },
        { id: 'o3-1', points: 15 },
        { id: 'o3-4', points: 15 },
        { id: 'o3-5', points: 10 },
        { id: 'o4-1', points: 15 },
        { id: 'o4-4', points: 15 }
      ]
    },
    {
      id: 'sc-1-4',
      semester: 1,
      scenarioNo: 4,
      title: '1. Dönem 2. Yazılı — MEB Senaryo 4',
      scope: '2., 3. ve 4. Ünite',
      units: ['unite-2', 'unite-3', 'unite-4'],
      items: [
        { id: 'o2-5', points: 15 },
        { id: 'o3-2', points: 15 },
        { id: 'o3-3', points: 15 },
        { id: 'o3-6', points: 15 },
        { id: 'o4-2', points: 15 },
        { id: 'o4-5', points: 10 },
        { id: 'o4-6', points: 15 }
      ]
    },
    {
      id: 'sc-2-1',
      semester: 2,
      scenarioNo: 1,
      title: '2. Dönem 1. Yazılı — MEB Senaryo 1',
      scope: '4. ve 5. Ünite',
      units: ['unite-4', 'unite-5'],
      items: [
        { id: 'o4-4', points: 15 },
        { id: 'o4-6', points: 15 },
        { id: 'o5-1', points: 15 },
        { id: 'o5-4', points: 15 },
        { id: 'o5-7', points: 15 },
        { id: 'o5-11', points: 10 },
        { id: 'o5-13', points: 15 }
      ]
    },
    {
      id: 'sc-2-2',
      semester: 2,
      scenarioNo: 2,
      title: '2. Dönem 1. Yazılı — MEB Senaryo 2',
      scope: '5. Ünite Odaklı (Ekonomik Faaliyetler)',
      units: ['unite-5'],
      items: [
        { id: 'o5-1', points: 15 },
        { id: 'o5-5', points: 15 },
        { id: 'o5-7', points: 15 },
        { id: 'o5-9', points: 15 },
        { id: 'o5-10', points: 15 },
        { id: 'o5-13', points: 15 },
        { id: 'o5-14', points: 10 }
      ]
    },
    {
      id: 'sc-2-3',
      semester: 2,
      scenarioNo: 3,
      title: '2. Dönem 2. Yazılı — MEB Senaryo 3',
      scope: '5., 6. ve 7. Ünite',
      units: ['unite-5', 'unite-6', 'unite-7'],
      items: [
        { id: 'o5-11', points: 10 },
        { id: 'o5-14', points: 15 },
        { id: 'o6-1', points: 15 },
        { id: 'o6-4', points: 10 },
        { id: 'o6-7', points: 15 },
        { id: 'o7-1', points: 10 },
        { id: 'o7-7', points: 15 },
        { id: 'o7-13', points: 10 }
      ]
    },
    {
      id: 'sc-2-4',
      semester: 2,
      scenarioNo: 4,
      title: '2. Dönem 2. Yazılı — MEB Senaryo 4',
      scope: '6. ve 7. Ünite (İklim, Su ve Ülkeler)',
      units: ['unite-6', 'unite-7'],
      items: [
        { id: 'o6-2', points: 15 },
        { id: 'o6-4', points: 15 },
        { id: 'o6-5', points: 10 },
        { id: 'o6-9', points: 15 },
        { id: 'o7-4', points: 15 },
        { id: 'o7-7', points: 15 },
        { id: 'o7-13', points: 15 }
      ]
    }
  ];

  // 3 Süreli Genel Deneme Sınavı (Konu Başarı Yüzdesi & Eksik Kazanım Raporlu)
  window.COG11.MOCK_EXAMS = [
    {
      id: 'mock-1',
      title: 'Genel Deneme Sınavı 1 (1. Dönem · Ünite 1–4)',
      durationMin: 30,
      description: 'Coğrafyanın Doğası, Web CBS, Su Kaynakları & Mavi Vatan ve Yerleşmeler konularını kapsayan 25 soruluk 1. dönem denemesi.',
      questionIds: [
        'q1-1', 'q1-3', 'q1-8', 'q1-10', 'q1-12', 'q1-21',
        'q2-1', 'q2-2', 'q2-5', 'q2-9', 'q2-10', 'q2-17',
        'q3-1', 'q3-5', 'q3-11', 'q3-12', 'q3-14', 'q3-18', 'q3-24',
        'q4-1', 'q4-3', 'q4-5', 'q4-11', 'q4-12', 'q4-14'
      ]
    },
    {
      id: 'mock-2',
      title: 'Genel Deneme Sınavı 2 (2. Dönem · Ünite 5–7)',
      durationMin: 30,
      description: 'Ekonomik Faaliyetler, Afetler ve Sürdürülebilir Çevre ile Bölgeler, Ülkeler ve Küresel Bağlantıları kapsayan 25 soruluk 2. dönem denemesi.',
      questionIds: [
        'q5-1', 'q5-2', 'q5-5', 'q5-9', 'q5-10', 'q5-14', 'q5-17', 'q5-18', 'q5-25',
        'q6-1', 'q6-2', 'q6-3', 'q6-8', 'q6-9', 'q6-10', 'q6-15', 'q6-16', 'q6-17',
        'q7-1', 'q7-3', 'q7-5', 'q7-9', 'q7-10', 'q7-13', 'q7-17'
      ]
    },
    {
      id: 'mock-3',
      title: 'Genel Deneme Sınavı 3 (Tüm Yıl · 7 Ünite)',
      durationMin: 40,
      description: 'MEB 11. Sınıf Coğrafya müfredatının tüm 7 ünitesinden dengeli seçilmiş 30 soruluk yıl sonu genel deneme sınavı.',
      questionIds: [
        'q1-4', 'q1-7', 'q1-15', 'q1-42',
        'q2-4', 'q2-12', 'q2-14', 'q2-21',
        'q3-2', 'q3-6', 'q3-13', 'q3-15',
        'q4-2', 'q4-7', 'q4-13', 'q4-17',
        'q5-3', 'q5-6', 'q5-12', 'q5-15', 'q5-19',
        'q6-4', 'q6-11', 'q6-12', 'q6-18',
        'q7-2', 'q7-8', 'q7-11', 'q7-14', 'q7-20'
      ]
    }
  ];

  // Hazır Yazdırılabilir Test, MEB Senaryo ve Genel Deneme Paketleri
  const unitTitles = [
    [1, 'Coğrafyanın Doğası'],
    [2, 'Mekânsal Bilgi Teknolojileri'],
    [3, 'Su Kaynakları ve Mavi Vatan'],
    [4, 'Beşerî Sistemler ve Yerleşmeler'],
    [5, 'Ekonomik Faaliyetler ve Etkileri'],
    [6, 'Afetler ve Sürdürülebilir Çevre'],
    [7, 'Bölgeler, Ülkeler ve Küresel Bağlantılar']
  ];

  const presets = [];
  unitTitles.forEach(([num, label]) => {
    presets.push({ id: `p-u${num}-t1`, title: `${num}. Ünite — Test 1 (20 Soru): ${label}`, type: 'mcq', units: [`unite-${num}`], testNo: 1, count: 20, cols: 2, category: 'unit', badge: 'Test 1' });
    presets.push({ id: `p-u${num}-t2`, title: `${num}. Ünite — Test 2 (20 Soru): ${label}`, type: 'mcq', units: [`unite-${num}`], testNo: 2, count: 20, cols: 2, category: 'unit', badge: 'Test 2' });
    presets.push({ id: `p-u${num}-t3`, title: `${num}. Ünite — Test 3 (20 Soru): ${label}`, type: 'mcq', units: [`unite-${num}`], testNo: 3, count: 20, cols: 2, category: 'unit', badge: 'Test 3' });
    presets.push({ id: `p-u${num}`, title: `${num}. Ünite Geniş Tarama (30 Soru): ${label}`, type: 'mcq', units: [`unite-${num}`], testNo: 'all', count: 30, cols: 2, category: 'unit', badge: 'Geniş Tarama' });
  });

  window.COG11.MEB_SCENARIOS.forEach((sc) => {
    presets.push({
      id: sc.id,
      title: `${sc.title} (${sc.scope})`,
      type: 'open',
      units: sc.units.slice(),
      scenarioId: sc.id,
      count: sc.items.length,
      cols: 1,
      category: 'scenario',
      badge: `${sc.semester}. Dönem Senaryo ${sc.scenarioNo}`
    });
  });

  window.COG11.MOCK_EXAMS.forEach((mk) => {
    presets.push({
      id: 'p-' + mk.id,
      title: mk.title,
      type: 'mcq',
      units: ['unite-1', 'unite-2', 'unite-3', 'unite-4', 'unite-5', 'unite-6', 'unite-7'],
      mockExamId: mk.id,
      count: mk.questionIds.length,
      cols: 2,
      category: 'mock',
      badge: `${mk.questionIds.length} Soru`
    });
  });

  window.COG11.EXAM_PRESETS = presets;
})();
