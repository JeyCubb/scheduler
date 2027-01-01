/**
 * Schedule Creator - Standalone Web Application
 * Connected with TIP Grade Calculator and JeyCub Terms Reviewer
 */

// ==========================================================================
// COURSE CATALOG & SCHEDULE SECTIONS
// ==========================================================================
// ==========================================================================
// 3RD YEAR FIRST SEMESTER (24 UNITS - ME31S1 BLOCK)
// ==========================================================================
const COURSES_3RD_1ST = [
  {
    code: 'GEC 008',
    title: 'Ethics',
    units: 3,
    color: '#1e40af',
    border: '#60a5fa',
    sections: [
      {
        id: 'ME31S1',
        desc: 'Mo/We/Fr 7:30–8:30 AM',
        room: 'Q-5504',
        slots: [
          { day: 0, start: 450, end: 510, room: 'Q-5504' },
          { day: 2, start: 450, end: 510, room: 'Q-5504' },
          { day: 4, start: 450, end: 510, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'ME 301',
    title: 'Deformable Bodies',
    units: 3,
    color: '#475569',
    border: '#94a3b8',
    sections: [
      {
        id: 'ME31S1',
        desc: 'Tu/Th 7:30–9:00 AM',
        room: 'Q-5504',
        slots: [
          { day: 1, start: 450, end: 540, room: 'Q-5504' },
          { day: 3, start: 450, end: 540, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'ME 403',
    title: 'Heat Transfer',
    units: 2,
    color: '#854d0e',
    border: '#eab308',
    sections: [
      {
        id: 'ME31S1',
        desc: 'We/Fr 8:30–9:30 AM',
        room: 'Q-5504',
        slots: [
          { day: 2, start: 510, end: 570, room: 'Q-5504' },
          { day: 4, start: 510, end: 570, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'ME 302',
    title: 'Fluid Mechanics',
    units: 3,
    color: '#15803d',
    border: '#4ade80',
    sections: [
      {
        id: 'ME31S1',
        desc: 'Tu/Th 9:00–10:30 AM',
        room: 'Q-5504',
        slots: [
          { day: 1, start: 540, end: 630, room: 'Q-5504' },
          { day: 3, start: 540, end: 630, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'BOSH 001',
    title: 'BOSH',
    units: 3,
    color: '#374151',
    border: '#9ca3af',
    sections: [
      {
        id: 'ME31S1',
        desc: 'Mo/We/Fr 9:30–10:30 AM',
        room: 'Q-5504',
        slots: [
          { day: 0, start: 570, end: 630, room: 'Q-5504' },
          { day: 2, start: 570, end: 630, room: 'Q-5504' },
          { day: 4, start: 570, end: 630, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'EE 001',
    title: 'ACDC',
    units: 3,
    color: '#c2410c',
    border: '#fb923c',
    sections: [
      {
        id: 'ME31S1',
        desc: 'Tu 10:30 AM–12:30 PM (Lec) & Th 10:30 AM–1:30 PM (Lab)',
        room: 'Q-5503 / Q-5324',
        slots: [
          { day: 1, start: 630, end: 750, room: 'Q-5503', tag: 'LEC' },
          { day: 3, start: 630, end: 810, room: 'Q-5324', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ECE 001',
    title: 'Electronics',
    units: 3,
    color: '#3b5998',
    border: '#60a5fa',
    sections: [
      {
        id: 'ME31S1',
        desc: 'We 10:30 AM–12:30 PM (Lec) & Fr 10:30 AM–1:30 PM (Lab)',
        room: 'Q-5504 / Q-5421',
        slots: [
          { day: 2, start: 630, end: 750, room: 'Q-5504', tag: 'LEC' },
          { day: 4, start: 630, end: 810, room: 'Q-5421', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 304',
    title: 'Machine Elements',
    units: 3,
    color: '#2563eb',
    border: '#60a5fa',
    sections: [
      {
        id: 'ME31S1',
        desc: 'Tu 1:30–3:30 PM (Lec) & Th 1:30–4:30 PM (Lab)',
        room: 'Q-5504 / Q-3102A',
        slots: [
          { day: 1, start: 810, end: 930, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 810, end: 990, room: 'Q-3102A', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 320',
    title: 'Computer Applications',
    units: 1,
    color: '#64748b',
    border: '#cbd5e1',
    sections: [
      {
        id: 'ME31S1',
        desc: 'We 1:30–4:30 PM (Lab)',
        room: 'Q-3210',
        slots: [
          { day: 2, start: 810, end: 990, room: 'Q-3210', tag: 'LAB' }
        ]
      }
    ]
  }
];

const SCHEDULE_COURSES = [
  {
    code: 'ME 411',
    title: 'Methods of Research for ME',
    units: 1,
    color: '#8b5cf6',
    border: '#a78bfa',
    sections: [
      { id: 'ME32S1', desc: 'Wed 9:30–10:30 AM', room: 'Q-5508', slots: [{ day: 2, start: 570, end: 630, room: 'Q-5508' }] },
      { id: 'ME32S2', desc: 'Thu 9:30–10:30 AM', room: 'Q-5507', slots: [{ day: 3, start: 570, end: 630, room: 'Q-5507' }] },
      { id: 'ME32S3', desc: 'Fri 3:30–4:30 PM', room: 'Q-5508', slots: [{ day: 4, start: 930, end: 990, room: 'Q-5508' }] }
    ]
  },
  {
    code: 'ME 404',
    title: 'Machine Design 1',
    units: 3,
    color: '#0284c7',
    border: '#38bdf8',
    sections: [
      { id: 'ME32S1', desc: 'Tu/Th 7:30–9:00 AM', room: 'Q-5504', slots: [{ day: 1, start: 450, end: 540, room: 'Q-5504' }, { day: 3, start: 450, end: 540, room: 'Q-5504' }] },
      { id: 'ME32S2', desc: 'We/Fr 1:30–3:00 PM', room: 'Q-5508', slots: [{ day: 2, start: 810, end: 900, room: 'Q-5508' }, { day: 4, start: 810, end: 900, room: 'Q-5508' }] },
      { id: 'ME32S3', desc: 'Tu/Th 7:30–9:00 PM', room: 'Q-5504', slots: [{ day: 1, start: 1170, end: 1260, room: 'Q-5504' }, { day: 3, start: 1170, end: 1260, room: 'Q-5504' }] }
    ]
  },
  {
    code: 'ME 407',
    title: 'Refrigeration Systems',
    units: 3,
    color: '#06b6d4',
    border: '#22d3ee',
    sections: [
      { id: 'ME32S1', desc: 'Tu/Th 9:00–10:30 AM', room: 'Q-5504', slots: [{ day: 1, start: 540, end: 630, room: 'Q-5504' }, { day: 3, start: 540, end: 630, room: 'Q-5504' }] },
      { id: 'ME32S2', desc: 'Tu/Th 1:30–3:00 PM', room: 'Q-5504', slots: [{ day: 1, start: 810, end: 900, room: 'Q-5504' }, { day: 3, start: 810, end: 900, room: 'Q-5504' }] },
      { id: 'ME32S3', desc: 'Tu/Th 12:00–1:30 PM', room: 'Q-5507', slots: [{ day: 1, start: 720, end: 810, room: 'Q-5507' }, { day: 3, start: 720, end: 810, room: 'Q-5507' }] }
    ]
  },
  {
    code: 'ME 409',
    title: 'Combustion Engineering',
    units: 2,
    color: '#d97706',
    border: '#fbbf24',
    sections: [
      { id: 'ME32S1', desc: 'We/Fr 1:30–2:30 PM', room: 'Q-5507', slots: [{ day: 2, start: 810, end: 870, room: 'Q-5507' }, { day: 4, start: 810, end: 870, room: 'Q-5507' }] },
      { id: 'ME32S2', desc: 'We/Fr 11:30 AM–12:30 PM', room: 'Q-5508', slots: [{ day: 2, start: 690, end: 750, room: 'Q-5508' }, { day: 4, start: 690, end: 750, room: 'Q-5508' }] },
      { id: 'ME32S3', desc: 'We/Fr 12:30–1:30 PM', room: 'Q-5507', slots: [{ day: 2, start: 750, end: 810, room: 'Q-5507' }, { day: 4, start: 750, end: 810, room: 'Q-5507' }] }
    ]
  },
  {
    code: 'ME 406',
    title: 'Fluid Machineries',
    units: 3,
    color: '#4f46e5',
    border: '#818cf8',
    sections: [
      { id: 'ME32S1', desc: 'We/Fr 2:30–4:00 PM', room: 'Q-5507', slots: [{ day: 2, start: 870, end: 960, room: 'Q-5507' }, { day: 4, start: 870, end: 960, room: 'Q-5507' }] },
      { id: 'ME32S2', desc: 'We/Fr 3:00–4:30 PM', room: 'Q-5504', slots: [{ day: 2, start: 900, end: 990, room: 'Q-5504' }, { day: 4, start: 900, end: 990, room: 'Q-5504' }] },
      { id: 'ME32S3', desc: 'Tu/Th 10:30 AM–12:00 PM', room: 'Q-5507', slots: [{ day: 1, start: 630, end: 720, room: 'Q-5507' }, { day: 3, start: 630, end: 720, room: 'Q-5507' }] }
    ]
  },
  {
    code: 'ME 007',
    title: 'Materials Science and Engineering for ME',
    units: 3,
    color: '#16a34a',
    border: '#4ade80',
    sections: [
      { id: 'ME32S1', desc: 'We 10:30-12:30 (L) & Fr 10:30-1:30 (Lab)', room: 'Q-2106', slots: [{ day: 2, start: 630, end: 750, room: 'Q-2106', tag: 'LEC' }, { day: 4, start: 630, end: 810, room: 'Q-2106', tag: 'LAB' }] },
      { id: 'ME32S2', desc: 'Tu 3-5 PM (L) & Th 3-6 PM (Lab)', room: 'Q-2106', slots: [{ day: 1, start: 900, end: 1020, room: 'Q-2106', tag: 'LEC' }, { day: 3, start: 900, end: 1080, room: 'Q-2106', tag: 'LAB' }] },
      { id: 'ME32S3', desc: 'We 5:30-7:30 (L) & Fr 4:30-7:30 (Lab)', room: 'Q-2106', slots: [{ day: 2, start: 1050, end: 1170, room: 'Q-2106', tag: 'LEC' }, { day: 4, start: 990, end: 1170, room: 'Q-2106', tag: 'LAB' }] }
    ]
  },
  {
    code: 'ME 401',
    title: 'Mechanical Engineering Lab 1',
    units: 1,
    color: '#0d9488',
    border: '#2dd4bf',
    sections: [
      { id: 'ME32S1', desc: 'Thu 10:30 AM–1:30 PM', room: 'Q-2105', slots: [{ day: 3, start: 630, end: 810, room: 'Q-2105' }] },
      { id: 'ME32S2', desc: 'Tue 10:30 AM–1:30 PM', room: 'Q-2105', slots: [{ day: 1, start: 630, end: 810, room: 'Q-2105' }] },
      { id: 'ME32S3', desc: 'Wed 1:30–4:30 PM', room: 'Q-2105', slots: [{ day: 2, start: 810, end: 990, room: 'Q-2105' }] },
      { id: 'Requested', desc: 'Sat 10:30 AM–1:30 PM', room: 'Q-2105', slots: [{ day: 5, start: 630, end: 810, room: 'Q-2105' }] }
    ]
  },
  {
    code: 'ECE 006',
    title: 'Control Engineering',
    units: 3,
    color: '#db2777',
    border: '#f472b6',
    sections: [
      { id: 'ME32S1', desc: 'Tu 1:30-4:30 (Lab) & Th 2:30-4:30 (Lec)', room: 'Q-5322/5507', slots: [{ day: 1, start: 810, end: 990, room: 'Q-5322', tag: 'LAB' }, { day: 3, start: 870, end: 990, room: 'Q-5507', tag: 'LEC' }] },
      { id: 'ME32S2', desc: 'Tu 7:30-10:30 (Lab) & Th 7:30-9:30 (Lec)', room: 'Q-5322/5507', slots: [{ day: 1, start: 450, end: 630, room: 'Q-5322', tag: 'LAB' }, { day: 3, start: 450, end: 570, room: 'Q-5507', tag: 'LEC' }] },
      { id: 'ME32S3', desc: 'Tu 4:30-6:30 (Lec) & Th 4:30-7:30 (Lab)', room: 'Q-5507/5322', slots: [{ day: 1, start: 990, end: 1110, room: 'Q-5507', tag: 'LEC' }, { day: 3, start: 990, end: 1170, room: 'Q-5322', tag: 'LAB' }] },
      { id: 'ME31S1', desc: 'We 2:30-4:30 (Lec) & Fr 1:30-4:30 (Lab)', room: 'Q-5414/5322', slots: [{ day: 2, start: 870, end: 990, room: 'Q-5414', tag: 'LEC' }, { day: 4, start: 810, end: 990, room: 'Q-5322', tag: 'LAB' }] }
    ]
  },
  {
    code: 'GEE 002',
    title: 'General Education Elective 2',
    units: 3,
    color: '#64748b',
    border: '#94a3b8',
    sections: [
      { id: 'ME32S1', desc: 'M/W/F 8:30–9:30 AM', room: 'Q-5507', slots: [{ day: 0, start: 510, end: 570, room: 'Q-5507' }, { day: 2, start: 510, end: 570, room: 'Q-5507' }, { day: 4, start: 510, end: 570, room: 'Q-5507' }] },
      { id: 'ME32S2', desc: 'M/W/F 10:30–11:30 AM', room: 'Q-5508', slots: [{ day: 0, start: 630, end: 690, room: 'Q-5508' }, { day: 2, start: 630, end: 690, room: 'Q-5508' }, { day: 4, start: 630, end: 690, room: 'Q-5508' }] },
      { id: 'ME32S3', desc: 'M/W/F 11:30 AM–12:30 PM', room: 'Q-5503', slots: [{ day: 0, start: 690, end: 750, room: 'Q-5503' }, { day: 2, start: 690, end: 750, room: 'Q-5503' }, { day: 4, start: 690, end: 750, room: 'Q-5503' }] },
      { id: 'ME22S2', desc: 'M/W/F 2:30–3:30 PM', room: 'Q-9506', slots: [{ day: 0, start: 870, end: 930, room: 'Q-9506' }, { day: 2, start: 870, end: 930, room: 'Q-9506' }, { day: 4, start: 870, end: 930, room: 'Q-9506' }] },
      { id: 'ME22S3', desc: 'M/W/F 9:30–10:30 AM', room: 'Q-5507', slots: [{ day: 0, start: 570, end: 630, room: 'Q-5507' }, { day: 2, start: 570, end: 630, room: 'Q-5507' }, { day: 4, start: 570, end: 630, room: 'Q-5507' }] },
      { id: 'BAFM22S1', desc: 'Tu/Th 10:30 AM–12:00 PM', room: 'Q-9301', slots: [{ day: 1, start: 630, end: 720, room: 'Q-9301' }, { day: 3, start: 630, end: 720, room: 'Q-9301' }] }
    ]
  },
  {
    code: 'GEE 003',
    title: 'General Education Elective 3',
    units: 3,
    color: '#475569',
    border: '#64748b',
    sections: [
      { id: 'ME32S1', desc: 'M/W/F 7:30–8:30 AM', room: 'Q-5504', slots: [{ day: 0, start: 450, end: 510, room: 'Q-5504' }, { day: 2, start: 450, end: 510, room: 'Q-5504' }, { day: 4, start: 450, end: 510, room: 'Q-5504' }] },
      { id: 'ME32S2', desc: 'M/W/F 9:30–10:30 AM', room: 'Q-5414', slots: [{ day: 0, start: 570, end: 630, room: 'Q-5414' }, { day: 2, start: 570, end: 630, room: 'Q-5414' }, { day: 4, start: 570, end: 630, room: 'Q-5414' }] },
      { id: 'ME32S3', desc: 'Tu/Th 1:30–3:00 PM', room: 'Q-5508', slots: [{ day: 1, start: 810, end: 900, room: 'Q-5508' }, { day: 3, start: 810, end: 900, room: 'Q-5508' }] },
      { id: 'ARCH22S4', desc: 'Tu/Th 7:30–9:00 AM', room: 'Q-9503', slots: [{ day: 1, start: 450, end: 540, room: 'Q-9503' }, { day: 3, start: 450, end: 540, room: 'Q-9503' }] },
      { id: 'ARCH22S5', desc: 'Tu/Th 9:00–10:30 AM', room: 'Q-9503', slots: [{ day: 1, start: 540, end: 630, room: 'Q-9503' }, { day: 3, start: 540, end: 630, room: 'Q-9503' }] },
      { id: 'ARCH22S3', desc: 'Tu/Th 12:00–1:30 PM', room: 'Q-9503', slots: [{ day: 1, start: 720, end: 810, room: 'Q-9503' }, { day: 3, start: 720, end: 810, room: 'Q-9503' }] }
    ]
  },
  {
    code: 'EMAN 001',
    title: 'Engineering Management',
    units: 2,
    color: '#ea580c',
    border: '#fb923c',
    sections: [
      { id: 'ME32S1', desc: 'Tue 10:30 AM–12:30 PM', room: 'Q-5504', slots: [{ day: 1, start: 630, end: 750, room: 'Q-5504' }] },
      { id: 'ME32S2', desc: 'Thu 10:30 AM–12:30 PM', room: 'Q-5504', slots: [{ day: 3, start: 630, end: 750, room: 'Q-5504' }] },
      { id: 'ME32S3', desc: 'Wed 7:30–9:30 PM', room: 'Q-5504', slots: [{ day: 2, start: 1170, end: 1290, room: 'Q-5504' }] }
    ]
  },
  {
    code: 'ME 403',
    title: 'Heat Transfer',
    units: 2,
    color: '#dc2626',
    border: '#f87171',
    isRetake: true,
    sections: [
      { id: 'ME31S1', desc: 'Tu/Th 10:30–11:30 AM', room: 'Q-5414', slots: [{ day: 1, start: 630, end: 690, room: 'Q-5414' }, { day: 3, start: 630, end: 690, room: 'Q-5414' }] }
    ]
  },
  {
    code: 'ME 223',
    title: 'Machine Shop Theory',
    units: 2,
    color: '#4d7c0f',
    border: '#a3e635',
    isRetake: true,
    sections: [
      { id: 'ME22S3', desc: 'Tu/Th 1:30–4:30 PM (Lab)', room: 'Q-2105', slots: [{ day: 1, start: 810, end: 990, room: 'Q-2105', tag: 'LAB' }, { day: 3, start: 810, end: 990, room: 'Q-2105', tag: 'LAB' }] },
      { id: 'Requested', desc: 'Tu/Th 4:30–7:30 PM (Lab)', room: 'Q-2105', slots: [{ day: 1, start: 990, end: 1170, room: 'Q-2105', tag: 'LAB' }, { day: 3, start: 990, end: 1170, room: 'Q-2105', tag: 'LAB' }] }
    ]
  },
  {
    code: 'ME 523',
    title: 'ME Laws, Ethics, Codes and Standards',
    units: 2,
    color: '#f59e0b',
    border: '#fbbf24',
    isAdvance: true,
    sections: [
      {
        id: 'ME41S1',
        desc: 'Mo/We 4:30–5:30 PM',
        room: 'Q-5508',
        slots: [
          { day: 0, start: 990, end: 1050, room: 'Q-5508' },
          { day: 2, start: 990, end: 1050, room: 'Q-5508' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Mo/We 12:30–1:30 PM',
        room: '',
        slots: [
          { day: 0, start: 750, end: 810, room: '' },
          { day: 2, start: 750, end: 810, room: '' }
        ]
      }
    ]
  },
  {
    code: 'ME 320',
    title: 'Computer Applications for ME',
    units: 1,
    color: '#0891b2',
    border: '#06b6d4',
    isRetake: true,
    sections: [
      {
        id: 'ME31S1',
        desc: 'Fr 7:30–10:30 AM (Lab)',
        room: 'Q-3210',
        slots: [
          { day: 4, start: 450, end: 630, room: 'Q-3210', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'EE 024',
    title: 'Electrical Machines 2',
    units: 4,
    color: '#d97706',
    border: '#fbbf24',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Tu/Th 7:30–10:30 AM',
        room: '2D / Q-5324',
        slots: [
          { day: 1, start: 450, end: 630, room: '2D' },
          { day: 3, start: 450, end: 630, room: 'Q-5324' }
        ]
      }
    ]
  },
  {
    code: 'CPE 006',
    title: 'Microprocessor Systems',
    units: 4,
    color: '#7c3aed',
    border: '#a78bfa',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Tu/Th 10:30 AM–1:30 PM',
        room: 'Q-5307A / Q-5424',
        slots: [
          { day: 1, start: 630, end: 810, room: 'Q-5307A' },
          { day: 3, start: 630, end: 810, room: 'Q-5424' }
        ]
      }
    ]
  },
  {
    code: 'EE 025',
    title: 'Electrical Apparatus and Devices',
    units: 3,
    color: '#e11d48',
    border: '#fda4af',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Tu 1:30–3:30 PM (Lec) & Th 1:30–4:30 PM (Lab)',
        room: 'Q-5326',
        slots: [
          { day: 1, start: 810, end: 930, room: 'Q-5326', tag: 'LEC' },
          { day: 3, start: 810, end: 990, room: 'Q-5326', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'EE 301',
    title: 'Integration Course for Electrical Engineering',
    units: 2,
    color: '#059669',
    border: '#6ee7b7',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Tue 6:00–8:00 PM',
        room: 'Q-5405',
        slots: [
          { day: 1, start: 1080, end: 1200, room: 'Q-5405' }
        ]
      }
    ]
  },
  {
    code: 'COE 002A',
    title: 'Introduction to Intellectual Property',
    units: 1,
    color: '#10b981',
    border: '#34d399',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Wed 1:30–4:30 PM',
        room: 'Q-5328',
        slots: [
          { day: 2, start: 810, end: 990, room: 'Q-5328' }
        ]
      }
    ]
  },
  {
    code: 'CADD 001B',
    title: 'Computer-Aided Drafting & Design',
    units: 1,
    color: '#db2777',
    border: '#f472b6',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Fri 7:30–10:30 AM',
        room: 'Q-3205',
        slots: [
          { day: 4, start: 450, end: 630, room: 'Q-3205' }
        ]
      }
    ]
  },
  {
    code: 'EE 028',
    title: 'Control Systems Analysis',
    units: 2,
    color: '#0284c7',
    border: '#38bdf8',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Fri 10:30 AM–12:30 PM',
        room: 'Q-5405',
        slots: [
          { day: 4, start: 630, end: 750, room: 'Q-5405' }
        ]
      }
    ]
  },
  {
    code: 'EE 027',
    title: 'Electrical Equipment, Law, Codes, and Professional Ethics',
    units: 2,
    color: '#0d9488',
    border: '#2dd4bf',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Mo/Fr 12:30–1:30 PM',
        room: 'Q-5405',
        slots: [
          { day: 0, start: 750, end: 810, room: 'Q-5405' },
          { day: 4, start: 750, end: 810, room: 'Q-5405' }
        ]
      }
    ]
  },
  {
    code: 'EE 026',
    title: 'Research Methods',
    units: 2,
    color: '#4f46e5',
    border: '#818cf8',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Mo 2:30–3:30 PM & Fr 2:30–4:30 PM',
        room: 'Q-5405',
        slots: [
          { day: 0, start: 870, end: 930, room: 'Q-5405' },
          { day: 4, start: 870, end: 990, room: 'Q-5405' }
        ]
      }
    ]
  },
  {
    code: 'CEC 001',
    title: 'Project Construction & Management',
    units: 3,
    color: '#15803d',
    border: '#4ade80',
    isEE: true,
    sections: [
      {
        id: 'EE32S1',
        desc: 'Mo/We/Fr 4:30–5:30 PM',
        room: 'Q-5412',
        slots: [
          { day: 0, start: 990, end: 1050, room: 'Q-5412' },
          { day: 2, start: 990, end: 1050, room: 'Q-5412' },
          { day: 4, start: 990, end: 1050, room: 'Q-5412' }
        ]
      }
    ]
  },
  {
    code: 'N002',
    title: 'National Service Training Program 2',
    units: 3,
    color: '#65a30d',
    border: '#a3e635',
    isJian: true,
    sections: [
      {
        id: 'ME12S2',
        desc: 'Fr 7:30–10:30 AM',
        room: 'Q-3504',
        slots: [
          { day: 4, start: 450, end: 630, room: 'Q-3504' }
        ]
      }
    ]
  },
  {
    code: 'STS',
    title: 'Science, Technology, and Society',
    units: 3,
    color: '#0891b2',
    border: '#22d3ee',
    isJian: true,
    sections: [
      {
        id: 'EE42S1',
        desc: 'Sa 7:30–10:30 AM',
        room: 'Q-5501',
        slots: [
          { day: 5, start: 450, end: 630, room: 'Q-5501' }
        ]
      }
    ]
  },
  {
    code: 'P002',
    title: 'Physical Activities Toward Health and Fitness 2 (PATHFIT 2)',
    units: 2,
    color: '#ea580c',
    border: '#fb923c',
    isJian: true,
    sections: [
      {
        id: 'IS12S2',
        desc: 'Tu 9:30–11:30 AM',
        room: '2A',
        slots: [
          { day: 1, start: 570, end: 690, room: '2A' }
        ]
      }
    ]
  },
  {
    code: 'EMATH2',
    title: 'Calculus 2',
    units: 3,
    color: '#dc2626',
    border: '#f87171',
    isJian: true,
    sections: [
      {
        id: 'ENSE12S1',
        desc: 'We/Fr 11:30 AM–12:30 PM',
        room: 'Q-9408',
        slots: [
          { day: 2, start: 690, end: 750, room: 'Q-9408' },
          { day: 4, start: 690, end: 750, room: 'Q-9408' }
        ]
      }
    ]
  },
  {
    code: 'EMATH1',
    title: 'Engineering Mathematics 1',
    units: 3,
    color: '#16a34a',
    border: '#4ade80',
    isJian: true,
    sections: [
      {
        id: 'ENSE12S1',
        desc: 'Tu/Th 12:00–1:00 PM',
        room: 'Q-9408',
        slots: [
          { day: 1, start: 720, end: 780, room: 'Q-9408' },
          { day: 3, start: 720, end: 780, room: 'Q-9408' }
        ]
      }
    ]
  },
  {
    code: 'JIAN-COMPPROG',
    title: 'Computer Programming',
    units: 1,
    color: '#ca8a04',
    border: '#facc15',
    isJian: true,
    sections: [
      {
        id: 'ME22S4',
        desc: 'Fr 1:30–4:30 PM',
        room: 'Q-3207',
        slots: [
          { day: 4, start: 810, end: 990, room: 'Q-3207' }
        ]
      }
    ]
  },
  {
    code: 'JIAN-ME223',
    title: 'Machine Shop Theory',
    units: 2,
    color: '#9333ea',
    border: '#c084fc',
    isJian: true,
    sections: [
      {
        id: 'ME22S4',
        desc: 'Tu/Th 4:30–7:30 PM',
        room: 'Q-8103',
        slots: [
          { day: 1, start: 990, end: 1170, room: 'Q-8103' },
          { day: 3, start: 990, end: 1170, room: 'Q-8103' }
        ]
      }
    ]
  }
];

// ==========================================================================
// 4TH YEAR SUMMER (4 UNITS) - MONDAY ASYNCHRONOUS (ZERO MONDAY CLASSES)
// ==========================================================================
const COURSES_4TH_SUMMER = [
  {
    code: 'ME 516',
    title: 'Manufacturing and Industrial Processes with Plant Visits',
    units: 2,
    color: '#0284c7',
    border: '#38bdf8',
    sections: [
      {
        id: 'ME40S1',
        desc: 'Wed 8:00–9:00 AM (Lec) & 9:00 AM–12:00 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 2, start: 480, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 2, start: 540, end: 720, room: 'Q-2106', tag: 'LAB' }
        ]
      },
      {
        id: 'ME40S2',
        desc: 'Fri 8:00–9:00 AM (Lec) & 9:00 AM–12:00 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 4, start: 480, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 4, start: 540, end: 720, room: 'Q-2106', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 410',
    title: 'Mechanical Engineering Lab 2',
    units: 2,
    color: '#0d9488',
    border: '#2dd4bf',
    sections: [
      {
        id: 'ME40S1',
        desc: 'Tu/Th 8:00–11:00 AM',
        room: 'Q-2105',
        slots: [
          { day: 1, start: 480, end: 660, room: 'Q-2105' },
          { day: 3, start: 480, end: 660, room: 'Q-2105' }
        ]
      },
      {
        id: 'ME40S2',
        desc: 'Tu/Th 1:00–4:00 PM',
        room: 'Q-2105',
        slots: [
          { day: 1, start: 780, end: 960, room: 'Q-2105' },
          { day: 3, start: 780, end: 960, room: 'Q-2105' }
        ]
      }
    ]
  }
];

// ==========================================================================
// 4TH YEAR FIRST SEMESTER (25 UNITS) - MONDAY ASYNCHRONOUS (ZERO MONDAY CLASSES)
// ==========================================================================
const COURSES_4TH_1ST = [
  {
    code: 'TECH 101A',
    title: 'Technology Entrepreneurship',
    units: 3,
    color: '#16a34a',
    border: '#4ade80',
    sections: [
      {
        id: 'ME41S1',
        desc: 'We/Fr 7:30–9:00 AM',
        room: 'Q-5504',
        slots: [
          { day: 2, start: 450, end: 540, room: 'Q-5504' },
          { day: 4, start: 450, end: 540, room: 'Q-5504' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'We/Fr 1:30–3:00 PM',
        room: 'Q-5504',
        slots: [
          { day: 2, start: 810, end: 900, room: 'Q-5504' },
          { day: 4, start: 810, end: 900, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'ME 519',
    title: 'Air Conditioning and Ventilation Systems',
    units: 3,
    color: '#06b6d4',
    border: '#22d3ee',
    sections: [
      {
        id: 'ME41S1',
        desc: 'We/Fr 9:00–10:30 AM',
        room: 'Q-5504',
        slots: [
          { day: 2, start: 540, end: 630, room: 'Q-5504' },
          { day: 4, start: 540, end: 630, room: 'Q-5504' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'We/Fr 3:00–4:30 PM',
        room: 'Q-5504',
        slots: [
          { day: 2, start: 900, end: 990, room: 'Q-5504' },
          { day: 4, start: 900, end: 990, room: 'Q-5504' }
        ]
      }
    ]
  },
  {
    code: 'MEE 001',
    title: 'Mechanical Engineering Elective 1',
    units: 2,
    color: '#6366f1',
    border: '#818cf8',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Wed 10:30 AM–12:30 PM',
        room: 'Q-5508',
        slots: [
          { day: 2, start: 630, end: 750, room: 'Q-5508' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Wed 4:30–6:30 PM',
        room: 'Q-5508',
        slots: [
          { day: 2, start: 990, end: 1110, room: 'Q-5508' }
        ]
      },
      {
        id: 'ME41S3',
        desc: 'Sat 1:00–3:00 PM',
        room: 'Q-5508',
        slots: [
          { day: 5, start: 780, end: 900, room: 'Q-5508' }
        ]
      }
    ]
  },
  {
    code: 'ME 524',
    title: 'Integration Course in Mathematics',
    units: 2,
    color: '#db2777',
    border: '#f472b6',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Wed 1:30–3:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 2, start: 810, end: 930, room: 'Q-5507' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Wed 10:30 AM–12:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 2, start: 630, end: 750, room: 'Q-5507' }
        ]
      }
    ]
  },
  {
    code: 'ME 523',
    title: 'ME Laws, Ethics, Codes and Standards',
    units: 2,
    color: '#d97706',
    border: '#fbbf24',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Mo/We 4:30–5:30 PM',
        room: 'Q-5508',
        slots: [
          { day: 0, start: 990, end: 1050, room: 'Q-5508' },
          { day: 2, start: 990, end: 1050, room: 'Q-5508' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Thu 5:30–7:30 PM',
        room: 'Q-5508',
        slots: [
          { day: 3, start: 1050, end: 1170, room: 'Q-5508' }
        ]
      }
    ]
  },
  {
    code: 'ME 514',
    title: 'Vibration Engineering',
    units: 2,
    color: '#4f46e5',
    border: '#818cf8',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Fri 10:30 AM–12:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 4, start: 630, end: 750, room: 'Q-5507' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Fri 4:30–6:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 4, start: 990, end: 1110, room: 'Q-5507' }
        ]
      }
    ]
  },
  {
    code: 'ME 522',
    title: 'Power Plant Design with Renewable Energy',
    units: 4,
    color: '#ea580c',
    border: '#fb923c',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Tu/Th 7:30-9:00 AM (L) & Fr 1:30-4:30 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 1, start: 450, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 450, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 4, start: 810, end: 990, room: 'Q-2106', tag: 'LAB' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Tu/Th 1:30-3:00 PM (L) & Tu 9:00-12:00 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 1, start: 810, end: 900, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 810, end: 900, room: 'Q-5504', tag: 'LEC' },
          { day: 1, start: 540, end: 720, room: 'Q-2106', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 521',
    title: 'Machine Design 2',
    units: 3,
    color: '#0284c7',
    border: '#38bdf8',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Tu/Th 9:00-10:00 AM (L) & Tu 10:00 AM-1:00 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 1, start: 540, end: 600, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 540, end: 600, room: 'Q-5504', tag: 'LEC' },
          { day: 1, start: 600, end: 780, room: 'Q-2106', tag: 'LAB' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Tu/Th 3:00-4:00 PM (L) & Th 9:00 AM-12:00 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 1, start: 900, end: 960, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 900, end: 960, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 540, end: 720, room: 'Q-2106', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 513',
    title: 'ME Design Project 1',
    units: 3,
    color: '#8b5cf6',
    border: '#a78bfa',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Thu 10:00 AM-12:00 PM (L) & Thu 1:00-4:00 PM (Lab)',
        room: 'Q-5507/2105',
        slots: [
          { day: 3, start: 600, end: 720, room: 'Q-5507', tag: 'LEC' },
          { day: 3, start: 780, end: 960, room: 'Q-2105', tag: 'LAB' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Tu/Th 4:00-5:00 PM (L) & Tu 5:00-8:00 PM (Lab)',
        room: 'Q-5507/2105',
        slots: [
          { day: 1, start: 960, end: 1020, room: 'Q-5507', tag: 'LEC' },
          { day: 3, start: 960, end: 1020, room: 'Q-5507', tag: 'LEC' },
          { day: 1, start: 1020, end: 1200, room: 'Q-2105', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 508',
    title: 'ME Project Study 1',
    units: 1,
    color: '#0d9488',
    border: '#2dd4bf',
    sections: [
      {
        id: 'ME41S1',
        desc: 'Sat 8:30–11:30 AM',
        room: 'Q-2105',
        slots: [
          { day: 5, start: 510, end: 690, room: 'Q-2105' }
        ]
      },
      {
        id: 'ME41S2',
        desc: 'Sat 1:00–4:00 PM',
        room: 'Q-2105',
        slots: [
          { day: 5, start: 780, end: 960, room: 'Q-2105' }
        ]
      }
    ]
  }
];

// ==========================================================================
// 4TH YEAR SECOND SEMESTER (18 UNITS) - MONDAY ASYNCHRONOUS (ZERO MONDAY CLASSES)
// ==========================================================================
const COURSES_4TH_2ND = [
  {
    code: 'ME 510',
    title: 'Industrial Plant Engineering',
    units: 4,
    color: '#0284c7',
    border: '#38bdf8',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Tu/Th 7:30-9:00 AM (L) & Tu 1:30-4:30 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 1, start: 450, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 3, start: 450, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 1, start: 810, end: 990, room: 'Q-2106', tag: 'LAB' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'We/Fr 7:30-9:00 AM (L) & Wed 1:30-4:30 PM (Lab)',
        room: 'Q-5504/2106',
        slots: [
          { day: 2, start: 450, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 4, start: 450, end: 540, room: 'Q-5504', tag: 'LEC' },
          { day: 2, start: 810, end: 990, room: 'Q-2106', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 515',
    title: 'ME Design Project 2',
    units: 3,
    color: '#8b5cf6',
    border: '#a78bfa',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Wed 8:00-9:00 AM (L) & We 9:00-12:00 & Fr 10:30-1:30 (Lab)',
        room: 'Q-5507/2105',
        slots: [
          { day: 2, start: 480, end: 540, room: 'Q-5507', tag: 'LEC' },
          { day: 2, start: 540, end: 720, room: 'Q-2105', tag: 'LAB' },
          { day: 4, start: 630, end: 810, room: 'Q-2105', tag: 'LAB' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'Thu 8:00-9:00 AM (L) & Th 9:00-12:00 & Fr 3:30-6:30 (Lab)',
        room: 'Q-5507/2105',
        slots: [
          { day: 3, start: 480, end: 540, room: 'Q-5507', tag: 'LEC' },
          { day: 3, start: 540, end: 720, room: 'Q-2105', tag: 'LAB' },
          { day: 4, start: 930, end: 1110, room: 'Q-2105', tag: 'LAB' }
        ]
      }
    ]
  },
  {
    code: 'ME 505',
    title: 'Mechanical Engineering Lab 3',
    units: 2,
    color: '#0d9488',
    border: '#2dd4bf',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Tu/Th 9:30 AM–12:30 PM',
        room: 'Q-2106',
        slots: [
          { day: 1, start: 570, end: 750, room: 'Q-2106' },
          { day: 3, start: 570, end: 750, room: 'Q-2106' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'We/Fr 9:30 AM–12:30 PM',
        room: 'Q-2106',
        slots: [
          { day: 2, start: 570, end: 750, room: 'Q-2106' },
          { day: 4, start: 570, end: 750, room: 'Q-2106' }
        ]
      }
    ]
  },
  {
    code: 'ME 526',
    title: 'Integration Course in Power Plant and Industrial Plant',
    units: 2,
    color: '#ea580c',
    border: '#fb923c',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Wed 1:30–3:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 2, start: 810, end: 930, room: 'Q-5507' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'Tue 3:30–5:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 1, start: 930, end: 1050, room: 'Q-5507' }
        ]
      }
    ]
  },
  {
    code: 'ME 525',
    title: 'Integration Course in Engineering and Science',
    units: 2,
    color: '#d97706',
    border: '#fbbf24',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Wed 3:30–5:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 2, start: 930, end: 1050, room: 'Q-5507' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'Tue 1:30–3:30 PM',
        room: 'Q-5507',
        slots: [
          { day: 1, start: 810, end: 930, room: 'Q-5507' }
        ]
      }
    ]
  },
  {
    code: 'MEE 002',
    title: 'Mechanical Engineering Elective 2',
    units: 2,
    color: '#6366f1',
    border: '#818cf8',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Fri 8:30–10:30 AM',
        room: 'Q-5508',
        slots: [
          { day: 4, start: 510, end: 630, room: 'Q-5508' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'Fri 1:30–3:30 PM',
        room: 'Q-5508',
        slots: [
          { day: 4, start: 810, end: 930, room: 'Q-5508' }
        ]
      },
      {
        id: 'ME42S3',
        desc: 'Sat 8:00–10:00 AM',
        room: 'Q-5508',
        slots: [
          { day: 5, start: 480, end: 600, room: 'Q-5508' }
        ]
      }
    ]
  },
  {
    code: 'ME 512',
    title: 'ME Project Study 2',
    units: 1,
    color: '#16a34a',
    border: '#4ade80',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Thu 1:30–4:30 PM',
        room: 'Q-2105',
        slots: [
          { day: 3, start: 810, end: 990, room: 'Q-2105' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'Thu 1:30–4:30 PM',
        room: 'Q-2105',
        slots: [
          { day: 3, start: 810, end: 990, room: 'Q-2105' }
        ]
      }
    ]
  },
  {
    code: 'ME 500',
    title: 'On-the-Job Training for ME (240 Hours)',
    units: 2,
    color: '#db2777',
    border: '#f472b6',
    sections: [
      {
        id: 'ME42S1',
        desc: 'Sat 8:00 AM–5:00 PM (Industry Placement)',
        room: 'INDUSTRY',
        slots: [
          { day: 5, start: 480, end: 1020, room: 'INDUSTRY', tag: 'OJT' }
        ]
      },
      {
        id: 'ME42S2',
        desc: 'Flexible / Industry Placement (240 Hours)',
        room: 'INDUSTRY',
        slots: [
          { day: 5, start: 480, end: 1020, room: 'INDUSTRY', tag: 'OJT' }
        ]
      }
    ]
  }
];

// ==========================================================================
// SEMESTER / TERM ARCHITECTURE
// ==========================================================================
const SEMESTERS = [
  {
    id: '3rd-1st',
    name: '3rd Year 1st Sem',
    shortName: '3rd Yr 1st Sem',
    meta: '9 Subjects • 24 Units',
    courses: COURSES_3RD_1ST
  },
  {
    id: '3rd-2nd',
    name: '3rd Year 2nd Sem',
    shortName: '3rd Yr 2nd Sem',
    meta: '11 Subjects • 27 Units',
    courses: SCHEDULE_COURSES
  },
  {
    id: '4th-summer',
    name: '4th Year Summer',
    shortName: '4th Yr Summer',
    meta: '2 Subjects • 4 Units',
    courses: COURSES_4TH_SUMMER
  },
  {
    id: '4th-1st',
    name: '4th Year 1st Sem',
    shortName: '4th Yr 1st Sem',
    meta: '10 Subjects • 25 Units',
    courses: COURSES_4TH_1ST
  },
  {
    id: '4th-2nd',
    name: '4th Year 2nd Sem',
    shortName: '4th Yr 2nd Sem',
    meta: '8 Subjects • 18 Units',
    courses: COURSES_4TH_2ND
  }
];

let activeSemesterId = localStorage.getItem('tip_sched_active_sem') || '3rd-2nd';
if (!SEMESTERS.find(s => s.id === activeSemesterId)) activeSemesterId = '3rd-2nd';

function getActiveSemester() {
  return SEMESTERS.find(s => s.id === activeSemesterId) || SEMESTERS[0];
}

function getActiveCourses() {
  return getActiveSemester().courses || [];
}

function getStorageKeyForSemester(semId) {
  return `tip_sched_selection_${semId}`;
}

// ==========================================================================
// STATE MANAGEMENT & PERSISTENCE
// ==========================================================================
// Prerequisite mutual-exclusion map:
// Selecting a failed/retake prerequisite automatically deselects courses that depend on it
// (and vice versa if switching back to a dependent course).
const PREREQUISITE_DEPENDENTS = {
  'ME 403': ['ME 407', 'ME 409', 'ME 406'] // Heat Transfer -> Refrigeration Systems, Combustion Engineering, Fluid Machineries
};

function enforcePrerequisiteRules(selectedCode) {
  if (selectedCode && PREREQUISITE_DEPENDENTS[selectedCode]) {
    PREREQUISITE_DEPENDENTS[selectedCode].forEach(depCode => {
      delete userScheduleSelection[depCode];
    });
  } else if (selectedCode) {
    Object.keys(PREREQUISITE_DEPENDENTS).forEach(prereqCode => {
      if (PREREQUISITE_DEPENDENTS[prereqCode].includes(selectedCode) && userScheduleSelection[prereqCode]) {
        delete userScheduleSelection[prereqCode];
      }
    });
  } else {
    Object.keys(PREREQUISITE_DEPENDENTS).forEach(prereqCode => {
      if (userScheduleSelection[prereqCode]) {
        PREREQUISITE_DEPENDENTS[prereqCode].forEach(depCode => {
          delete userScheduleSelection[depCode];
        });
      }
    });
  }
}

let userScheduleSelection = {};

function initScheduleCreatorState() {
  const currentKey = getStorageKeyForSemester(activeSemesterId);
  const saved = localStorage.getItem(currentKey);
  if (saved) {
    try {
      userScheduleSelection = JSON.parse(saved);
    } catch (e) {
      userScheduleSelection = {};
    }
  } else if (activeSemesterId === '3rd-2nd') {
    const legacySaved = localStorage.getItem('tip_sched_selection_v1');
    if (legacySaved) {
      try {
        userScheduleSelection = JSON.parse(legacySaved);
      } catch (e) {
        applySchedulePreset('A', true);
      }
    } else {
      applySchedulePreset('A', true);
    }
  } else {
    // Fresh semester visit: pre-populate with recommended Choice A
    applySchedulePreset('A', true);
  }

  // Clean up any stale courses from previous selections that don't belong to this semester
  const activeCourseCodes = new Set(getActiveCourses().map(c => c.code));
  Object.keys(userScheduleSelection).forEach(code => {
    if (!activeCourseCodes.has(code)) {
      delete userScheduleSelection[code];
    }
  });

  enforcePrerequisiteRules();
}

function saveScheduleCreatorState() {
  const currentKey = getStorageKeyForSemester(activeSemesterId);
  localStorage.setItem(currentKey, JSON.stringify(userScheduleSelection));
  if (activeSemesterId === '3rd-2nd') {
    localStorage.setItem('tip_sched_selection_v1', JSON.stringify(userScheduleSelection));
  }
}

let currentSchedulePreset = localStorage.getItem('tip_sched_active_preset') || null;

function getActivePresetName() {
  if (activeSemesterId === '3rd-2nd') {
    const s = userScheduleSelection;
    if (s['N002'] === 'ME12S2' && s['STS'] === 'EE42S1' && s['P002'] === 'IS12S2' &&
        s['EMATH2'] === 'ENSE12S1' && s['EMATH1'] === 'ENSE12S1' &&
        s['JIAN-COMPPROG'] === 'ME22S4' && s['JIAN-ME223'] === 'ME22S4') {
      return 'Jian';
    }
    if (s['EE 024'] === 'EE32S1' && s['CPE 006'] === 'EE32S1' && s['EE 025'] === 'EE32S1' &&
        s['EE 301'] === 'EE32S1' && s['COE 002A'] === 'EE32S1' && s['CADD 001B'] === 'EE32S1' &&
        s['EE 028'] === 'EE32S1' && s['EE 027'] === 'EE32S1' && s['EE 026'] === 'EE32S1' &&
        s['CEC 001'] === 'EE32S1') {
      return 'Lype';
    }
    if (s['ECE 006'] === 'ME32S2' && s['EMAN 001'] === 'ME32S2' && s['ME 007'] === 'ME32S2' &&
        s['ME 401'] === 'ME32S2' && s['ME 404'] === 'ME32S2' && s['ME 406'] === 'ME32S2' &&
        s['ME 407'] === 'ME32S2' && s['ME 409'] === 'ME32S2' && s['ME 411'] === 'ME32S2' &&
        s['ME 320'] === 'ME31S1' && s['ME 523'] === 'ME41S1') {
      return 'Andrei';
    }
    if (s['ECE 006'] === 'ME32S1' && s['EMAN 001'] === 'ME32S3' && s['GEE 002'] === 'ME32S1' &&
        s['GEE 003'] === 'ME32S1' && s['ME 007'] === 'ME32S1' && s['ME 401'] === 'ME32S3' &&
        s['ME 403'] === 'ME31S1' && s['ME 404'] === 'ME32S1' && s['ME 411'] === 'ME32S1' &&
        s['ME 523'] === 'ME41S1') {
      return 'Joshua & Karl';
    }
    if (s['ME 403'] === 'ME31S1' && s['ME 411'] === 'ME32S1' && s['ME 404'] === 'ME32S1' &&
        s['EMAN 001'] === 'ME32S3' && s['ME 007'] === 'ME32S1' && s['GEE 002'] === 'ME32S1' &&
        s['GEE 003'] === 'ME32S1' && s['ME 401'] === 'ME32S3' && s['ME 223'] === 'ME22S3' &&
        s['ECE 006'] === 'ME32S3' && s['ME 523'] === 'ME41S2') {
      return 'Marinell';
    }
    const courses = getActiveCourses();
    const regular = courses.filter(c => !c.isRetake && !c.isAdvance && !c.isEE && !c.isJian && c.code !== 'ME 523' && c.code !== 'ME 320');
    if (regular.length > 0 && regular.every(c => s[c.code] === 'ME32S1') && Object.keys(s).length === regular.length) {
      return 'S1';
    }
    if (regular.length > 0 && regular.every(c => s[c.code] === 'ME32S2') && Object.keys(s).length === regular.length) {
      return 'S2';
    }
  } else if (activeSemesterId === '3rd-1st') {
    const courses = getActiveCourses();
    const s = userScheduleSelection;
    if (courses.length > 0 && courses.every(c => s[c.code] === 'ME31S1')) {
      return 'ME31S1';
    }
    return currentSchedulePreset || null;
  } else {
    if (currentSchedulePreset === 'A' || currentSchedulePreset === 'S1') return 'Choice A';
    if (currentSchedulePreset === 'B' || currentSchedulePreset === 'S2') return 'Choice B';
    if (currentSchedulePreset === 'C') return 'Choice C';
    return currentSchedulePreset || null;
  }
  return currentSchedulePreset || null;
}

function getPresetCycleList() {
  if (activeSemesterId === '3rd-1st') {
    return ['ME31S1'];
  }
  if (activeSemesterId === '3rd-2nd') {
    return ['S1', 'S2', 'Marinell', 'Joshua & Karl', 'Andrei', 'Lype', 'Jian'];
  }
  if (activeSemesterId === '4th-1st' || activeSemesterId === '4th-2nd') {
    return ['A', 'B', 'C'];
  }
  if (activeSemesterId === '4th-summer') {
    return ['A', 'B'];
  }
  return ['A', 'B'];
}

function cycleSchedulePreset(direction) {
  const list = getPresetCycleList();
  if (!list || list.length === 0) return;

  const current = getActivePresetName();
  let currentIndex = list.findIndex(p => {
    if (p === current) return true;
    if ((p === 'A' || p === 'S1') && (current === 'A' || current === 'S1' || current === 'Choice A')) return true;
    if ((p === 'B' || p === 'S2') && (current === 'B' || current === 'S2' || current === 'Choice B')) return true;
    if (p === 'C' && (current === 'C' || current === 'Choice C')) return true;
    return false;
  });

  let nextIndex;
  if (currentIndex === -1) {
    nextIndex = direction > 0 ? 0 : list.length - 1;
  } else {
    nextIndex = (currentIndex + direction + list.length) % list.length;
  }

  const nextPreset = list[nextIndex];
  applySchedulePreset(nextPreset);

  // If in normal (non-focus) mode, prevent idle timer from abruptly auto-hiding during interaction
  if (!document.body.classList.contains('sched-focus-autohide')) {
    clearTimeout(idleTimeout);
    if (!isModalOpen) {
      idleTimeout = setTimeout(() => enterFocusMode(false), IDLE_DELAY_MS);
    }
  }

  // Smooth scroll active item into view inside Zen popup if open
  const zenPopup = document.getElementById('sched-zen-presets-popup');
  if (zenPopup && zenPopup.classList.contains('is-open')) {
    const activeItem = zenPopup.querySelector(`.sched-zen-popup-item[data-preset="${nextPreset}"]`);
    if (activeItem && typeof activeItem.scrollIntoView === 'function') {
      activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  // Also ensure toolbar button is visible if in toolbar mode
  const activeBtn = document.querySelector('.sched-preset-btn.is-active-preset');
  if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
    activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }
}
window.cycleSchedulePreset = cycleSchedulePreset;
window.getActivePresetName = getActivePresetName;

function applySchedulePreset(preset, silent = false) {
  const courses = getActiveCourses();
  userScheduleSelection = {};
  const isA = preset === 'A' || preset === 'S1';
  const isB = preset === 'B' || preset === 'S2';
  if (preset === 'Joshua & Karl' || preset === 'Joshua' || preset === 'Karl') {
    currentSchedulePreset = 'Joshua & Karl';
    localStorage.setItem('tip_sched_active_preset', 'Joshua & Karl');
  } else if (preset === 'Marinell') {
    currentSchedulePreset = 'Marinell';
    localStorage.setItem('tip_sched_active_preset', 'Marinell');
  } else if (preset === 'Andrei') {
    currentSchedulePreset = 'Andrei';
    localStorage.setItem('tip_sched_active_preset', 'Andrei');
  } else if (preset === 'Lype') {
    currentSchedulePreset = 'Lype';
    localStorage.setItem('tip_sched_active_preset', 'Lype');
  } else if (preset === 'Jian') {
    currentSchedulePreset = 'Jian';
    localStorage.setItem('tip_sched_active_preset', 'Jian');
  } else if (isA) {
    currentSchedulePreset = 'S1';
    localStorage.setItem('tip_sched_active_preset', 'S1');
  } else if (isB) {
    currentSchedulePreset = 'S2';
    localStorage.setItem('tip_sched_active_preset', 'S2');
  } else {
    currentSchedulePreset = null;
    localStorage.removeItem('tip_sched_active_preset');
  }
  if (activeSemesterId === '3rd-2nd') {
    if (isA) {
      courses.forEach(c => {
        if (c.isRetake || c.isAdvance || c.isEE || c.isJian || c.code === 'ME 523' || c.code === 'ME 320') return;
        const match = c.sections.find(s => s.id === 'ME32S1');
        if (match) userScheduleSelection[c.code] = match.id;
        else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
      });
    } else if (isB) {
      courses.forEach(c => {
        if (c.isRetake || c.isAdvance || c.isEE || c.isJian || c.code === 'ME 523' || c.code === 'ME 320') return;
        const match = c.sections.find(s => s.id === 'ME32S2');
        if (match) userScheduleSelection[c.code] = match.id;
        else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
      });
    } else if (preset === 'Marinell') {
      courses.forEach(c => {
        if (c.code === 'ME 403') userScheduleSelection[c.code] = 'ME31S1';
        else if (c.code === 'ME 411') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'ME 404') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'EMAN 001') userScheduleSelection[c.code] = 'ME32S3';
        else if (c.code === 'ME 007') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'GEE 002') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'GEE 003') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'ME 401') userScheduleSelection[c.code] = 'ME32S3';
        else if (c.code === 'ME 223') userScheduleSelection[c.code] = 'ME22S3';
        else if (c.code === 'ECE 006') userScheduleSelection[c.code] = 'ME32S3';
        else if (c.code === 'ME 523') userScheduleSelection[c.code] = 'ME41S2';
      });
    } else if (preset === 'Joshua & Karl' || preset === 'Joshua' || preset === 'Karl') {
      courses.forEach(c => {
        if (c.code === 'ECE 006') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'EMAN 001') userScheduleSelection[c.code] = 'ME32S3';
        else if (c.code === 'GEE 002') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'GEE 003') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'ME 007') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'ME 401') userScheduleSelection[c.code] = 'ME32S3';
        else if (c.code === 'ME 403') userScheduleSelection[c.code] = 'ME31S1';
        else if (c.code === 'ME 404') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'ME 411') userScheduleSelection[c.code] = 'ME32S1';
        else if (c.code === 'ME 523') userScheduleSelection[c.code] = 'ME41S1';
      });
    } else if (preset === 'Andrei') {
      courses.forEach(c => {
        if (c.code === 'ECE 006') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'EMAN 001') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 007') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 401') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 404') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 406') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 407') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 409') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 411') userScheduleSelection[c.code] = 'ME32S2';
        else if (c.code === 'ME 320') userScheduleSelection[c.code] = 'ME31S1';
        else if (c.code === 'ME 523') userScheduleSelection[c.code] = 'ME41S1';
      });
    } else if (preset === 'Lype') {
      courses.forEach(c => {
        if (c.isEE) {
          const match = c.sections.find(s => s.id === 'EE32S1');
          if (match) userScheduleSelection[c.code] = match.id;
          else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
        }
      });
    } else if (preset === 'Jian') {
      courses.forEach(c => {
        if (c.isJian && c.sections.length > 0) {
          userScheduleSelection[c.code] = c.sections[0].id;
        }
      });
    }
  } else if (activeSemesterId === '3rd-1st') {
    currentSchedulePreset = 'ME31S1';
    localStorage.setItem('tip_sched_active_preset', 'ME31S1');
    courses.forEach(c => {
      const match = c.sections.find(s => s.id === 'ME31S1');
      if (match) userScheduleSelection[c.code] = match.id;
      else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
    });
  } else if (activeSemesterId === '4th-summer') {
    const targetSec = isA ? 'ME40S1' : 'ME40S2';
    courses.forEach(c => {
      const match = c.sections.find(s => s.id === targetSec);
      if (match) userScheduleSelection[c.code] = match.id;
      else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
    });
  } else if (activeSemesterId === '4th-1st') {
    const targetSec = isA ? 'ME41S1' : (isB ? 'ME41S2' : 'ME41S3');
    courses.forEach(c => {
      const match = c.sections.find(s => s.id === targetSec);
      if (match) userScheduleSelection[c.code] = match.id;
      else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
    });
  } else if (activeSemesterId === '4th-2nd') {
    const targetSec = isA ? 'ME42S1' : (isB ? 'ME42S2' : 'ME42S3');
    courses.forEach(c => {
      const match = c.sections.find(s => s.id === targetSec);
      if (match) userScheduleSelection[c.code] = match.id;
      else if (c.sections.length > 0) userScheduleSelection[c.code] = c.sections[0].id;
    });
  } else {
    courses.forEach(c => {
      if (c.sections && c.sections.length > 0) {
        userScheduleSelection[c.code] = c.sections[0].id;
      }
    });
  }
  enforcePrerequisiteRules();
  saveScheduleCreatorState();
  window._hcAnimateGridBlocks = !silent;
  renderScheduleView();
  window._hcAnimateGridBlocks = false;
  const loadedLabel = currentSchedulePreset || preset;
  if (!silent && loadedLabel) {
    hcShowToast(`Loaded ${loadedLabel} schedule`, 'success');
  }
}

function toggleScheduleSection(courseCode, sectionId) {
  const prevSnapshot = JSON.stringify(userScheduleSelection);
  const prevSection = userScheduleSelection[courseCode];
  let actionLabel = '';
  if (prevSection === sectionId) {
    delete userScheduleSelection[courseCode];
    actionLabel = `Removed ${courseCode}`;
  } else {
    userScheduleSelection[courseCode] = sectionId;
    enforcePrerequisiteRules(courseCode);
    actionLabel = prevSection ? `Swapped ${courseCode} to ${sectionId}` : `Added ${courseCode}`;
  }
  saveScheduleCreatorState();
  renderScheduleView();
  if (prevSection) {
    showScheduleUndoToast(actionLabel, prevSnapshot);
  }
}

function removeCourseFromSchedule(courseCode) {
  if (userScheduleSelection[courseCode]) {
    const prevSnapshot = JSON.stringify(userScheduleSelection);
    delete userScheduleSelection[courseCode];
    saveScheduleCreatorState();
    renderScheduleView();
    showScheduleUndoToast(`Removed ${courseCode}`, prevSnapshot);
  }
}

// ==========================================================================
// REMOVE SUBJECT PROMPT MODAL
// ==========================================================================
let pendingRemoveCourseCode = null;
let isModalOpen = false;

function promptRemoveSubject(courseCode) {
  const course = getActiveCourses().find(c => c.code === courseCode);
  if (!course) return;

  const sectionId = userScheduleSelection[courseCode];
  if (!sectionId) return; // Not currently enrolled in scheduler

  const section = course.sections.find(s => s.id === sectionId);
  pendingRemoveCourseCode = courseCode;

  const modalEl = document.getElementById('sched-remove-modal');
  const previewEl = document.getElementById('sched-modal-subject-preview');
  if (!modalEl || !previewEl) {
    if (window.confirm(`Are you sure you want to remove ${course.title} (${course.code}) from your schedule?`)) {
      removeCourseFromSchedule(courseCode);
    }
    return;
  }

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const colorDisplay = isLight ? course.color : (course.border || course.color);
  previewEl.style.borderLeftColor = course.border || course.color;

  const secTime = section ? section.desc : '';
  const secRoomOnly = (section && section.room) ? section.room : '';

  previewEl.innerHTML = `
    <table class="sched-modal-table">
      <tbody>
        <tr>
          <th scope="row">Subject</th>
          <td>${course.title}</td>
        </tr>
        <tr>
          <th scope="row">Course Code</th>
          <td>${course.code}</td>
        </tr>
        <tr>
          <th scope="row">Units</th>
          <td>${course.units} ${course.units === 1 ? 'Unit' : 'Units'}</td>
        </tr>
        <tr>
          <th scope="row">Section</th>
          <td>${sectionId}</td>
        </tr>
        ${secTime ? `
        <tr>
          <th scope="row">Schedule</th>
          <td>${secTime}</td>
        </tr>
        ` : ''}
        ${secRoomOnly ? `
        <tr>
          <th scope="row">Room</th>
          <td>${secRoomOnly}</td>
        </tr>
        ` : ''}
      </tbody>
    </table>
  `;

  exitFocusMode();
  isModalOpen = true;
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');

  const cancelBtn = document.getElementById('sched-modal-btn-cancel');
  if (cancelBtn) {
    setTimeout(() => cancelBtn.focus(), 60);
  }
}

function closeRemoveModal() {
  const modalEl = document.getElementById('sched-remove-modal');
  if (modalEl) {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
  }
  pendingRemoveCourseCode = null;
  isModalOpen = false;
  resetIdleTimer();
}

function confirmRemoveSubject() {
  if (pendingRemoveCourseCode) {
    const codeToRemove = pendingRemoveCourseCode;
    const course = getActiveCourses().find(c => c.code === codeToRemove);
    closeRemoveModal();
    const blocks = [...document.querySelectorAll(`.sched-event-block[data-course-code="${CSS.escape(codeToRemove)}"]`)];
    if (blocks.length > 0 && !hcReducedMotion()) {
      blocks.forEach(b => b.classList.add('hc-block-removing'));
      setTimeout(() => {
        removeCourseFromSchedule(codeToRemove);
        hcShowToast(`Removed ${course ? course.code : codeToRemove}`, 'info');
      }, 185);
    } else {
      removeCourseFromSchedule(codeToRemove);
      hcShowToast(`Removed ${course ? course.code : codeToRemove}`, 'info');
    }
  } else {
    closeRemoveModal();
  }
}

// Global hooks for testing or external access
window.promptRemoveSubject = promptRemoveSubject;
window.removeCourseFromSchedule = removeCourseFromSchedule;
window.closeRemoveModal = closeRemoveModal;

// ==========================================================================
// SEMESTER SELECTION MODAL (Triggered secretly by clicking unboxed stats)
// ==========================================================================
let isSemModalOpen = false;

function openSemesterModal() {
  if (isLypeSelected() || isJianSelected()) return;
  const modalEl = document.getElementById('sched-sem-modal');
  const listEl = document.getElementById('sched-sem-options-list');
  if (!modalEl || !listEl) return;

  listEl.innerHTML = SEMESTERS.map(sem => {
    const isActive = sem.id === activeSemesterId;
    return `
      <button type="button" class="sched-sem-option${isActive ? ' is-active' : ''}" data-sem-id="${sem.id}" onclick="switchSemester('${sem.id}')">
        <div class="sched-sem-option-main">
          <div class="sched-sem-option-title">${sem.name}</div>
          <div class="sched-sem-option-meta">${sem.meta}</div>
        </div>
      </button>
    `;
  }).join('');

  listEl.onclick = (e) => {
    const opt = e.target.closest('.sched-sem-option');
    if (opt) {
      const semId = opt.getAttribute('data-sem-id') || opt.dataset.semId;
      if (semId) switchSemester(semId);
    }
  };

  exitFocusMode();
  isModalOpen = true;
  isSemModalOpen = true;
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
  const trigger = document.getElementById('sched-sem-selector-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', 'true');
}

function closeSemesterModal() {
  const modalEl = document.getElementById('sched-sem-modal');
  if (modalEl) {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
  }
  isSemModalOpen = false;
  const removeModalEl = document.getElementById('sched-remove-modal');
  const isRemoveOpen = removeModalEl && removeModalEl.classList.contains('is-open');
  if (!isRemoveOpen) {
    isModalOpen = false;
  }
  const trigger = document.getElementById('sched-sem-selector-trigger');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
  resetIdleTimer();
}

function switchSemester(newSemId) {
  if (!newSemId) return;
  if (activeSemesterId === newSemId) {
    closeSemesterModal();
    return;
  }
  currentSchedulePreset = null;
  localStorage.removeItem('tip_sched_active_preset');
  activeSemesterId = newSemId;
  localStorage.setItem('tip_sched_active_sem', newSemId);
  initScheduleCreatorState();
  renderScheduleView();
  closeSemesterModal();
}
window.switchSemester = switchSemester;
window.openSemesterModal = openSemesterModal;
window.closeSemesterModal = closeSemesterModal;

function isLypeSelected() {
  if (activeSemesterId !== '3rd-2nd') return false;
  if (currentSchedulePreset === 'Lype') return true;
  const s = userScheduleSelection;
  return Boolean(s && s['EE 024'] === 'EE32S1');
}

function isJianSelected() {
  if (activeSemesterId !== '3rd-2nd') return false;
  if (currentSchedulePreset === 'Jian') return true;
  const s = userScheduleSelection;
  return Boolean(s && s['N002'] === 'ME12S2');
}

function isAndreiSelected() {
  if (activeSemesterId !== '3rd-2nd') return false;
  return currentSchedulePreset === 'Andrei' || Boolean(userScheduleSelection && userScheduleSelection['ME 320']);
}

function isMarinellSelected() {
  if (activeSemesterId !== '3rd-2nd') return false;
  return currentSchedulePreset === 'Marinell' || Boolean(userScheduleSelection && userScheduleSelection['ME 223']);
}

function getVisibleCourses(courses) {
  if (activeSemesterId !== '3rd-2nd') return courses;
  if (isLypeSelected()) return courses.filter(c => Boolean(c.isEE));
  if (isJianSelected()) return courses.filter(c => Boolean(c.isJian));
  const showAndrei = isAndreiSelected();
  const showMarinell = isMarinellSelected();
  return courses.filter(c => {
    if (c.isEE || c.isJian) return false;
    if (c.code === 'ME 320' && !showAndrei) return false;
    if (c.code === 'ME 223' && !showMarinell) return false;
    return true;
  });
}

function isFullWidthBlockSchedule() {
  return isLypeSelected() || isJianSelected() || activeSemesterId === '3rd-1st';
}

function renderScheduleView() {
  const isLype = isLypeSelected();
  const isJian = isJianSelected();
  const isFullWidth = isFullWidthBlockSchedule();
  document.body.classList.toggle('sched-lype-active', isFullWidth);
  document.body.classList.toggle('sched-lype-locked', isLype || isJian);
  renderScheduleSidebar();
  renderScheduleGrid();
  updateScheduleStats();
}

// ==========================================================================
// CONFLICT CALCULATION LOGIC
// ==========================================================================
function getScheduleConflicts() {
  const activeEvents = [];
  const courses = getActiveCourses();
  courses.forEach(course => {
    const secId = userScheduleSelection[course.code];
    if (!secId) return;
    const sec = course.sections.find(s => s.id === secId);
    if (!sec) return;

    sec.slots.forEach(slot => {
      activeEvents.push({
        code: course.code,
        title: course.title,
        units: course.units,
        color: course.color,
        border: course.border,
        sectionId: sec.id,
        day: slot.day,
        start: slot.start,
        end: slot.end,
        room: slot.room || sec.room || '',
        tag: slot.tag || ''
      });
    });
  });

  const conflictingIndices = new Set();
  const conflictingCourseCodes = new Set();
  const conflictingSections = new Set(); // Key: `${code}__${secId}`
  const courseConflictsMap = {};  // courseCode -> Array of partner conflict objects
  const sectionConflictsMap = {}; // `${code}__${secId}` -> Array of partner conflict objects
  const eventConflictsMap = {};   // eventIndex -> Array of partner conflict objects

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  for (let i = 0; i < activeEvents.length; i++) {
    for (let j = i + 1; j < activeEvents.length; j++) {
      const a = activeEvents[i];
      const b = activeEvents[j];
      if (a.day === b.day && Math.max(a.start, b.start) < Math.min(a.end, b.end)) {
        conflictingIndices.add(i);
        conflictingIndices.add(j);
        conflictingCourseCodes.add(a.code);
        conflictingCourseCodes.add(b.code);
        const aSecKey = `${a.code}__${a.sectionId}`;
        const bSecKey = `${b.code}__${b.sectionId}`;
        conflictingSections.add(aSecKey);
        conflictingSections.add(bSecKey);

        const overlapStart = Math.max(a.start, b.start);
        const overlapEnd = Math.min(a.end, b.end);
        const dayName = dayNames[a.day] || '';
        const overlapTimeStr = `${dayName} ${formatTimeMinutes(overlapStart)}–${formatTimeMinutes(overlapEnd)}`;

        const conflictForA = {
          withCode: b.code,
          withTitle: b.title,
          withSection: b.sectionId,
          withRoom: b.room,
          dayName,
          overlapStart,
          overlapEnd,
          overlapTimeStr,
          partnerIndex: j
        };
        const conflictForB = {
          withCode: a.code,
          withTitle: a.title,
          withSection: a.sectionId,
          withRoom: a.room,
          dayName,
          overlapStart,
          overlapEnd,
          overlapTimeStr,
          partnerIndex: i
        };

        if (!courseConflictsMap[a.code]) courseConflictsMap[a.code] = [];
        courseConflictsMap[a.code].push(conflictForA);
        if (!courseConflictsMap[b.code]) courseConflictsMap[b.code] = [];
        courseConflictsMap[b.code].push(conflictForB);

        if (!sectionConflictsMap[aSecKey]) sectionConflictsMap[aSecKey] = [];
        sectionConflictsMap[aSecKey].push(conflictForA);
        if (!sectionConflictsMap[bSecKey]) sectionConflictsMap[bSecKey] = [];
        sectionConflictsMap[bSecKey].push(conflictForB);

        if (!eventConflictsMap[i]) eventConflictsMap[i] = [];
        eventConflictsMap[i].push(conflictForA);
        if (!eventConflictsMap[j]) eventConflictsMap[j] = [];
        eventConflictsMap[j].push(conflictForB);
      }
    }
  }

  // Potential conflicts for unselected sections against currently selected other courses
  const potentialConflictSections = new Set();
  const potentialConflictsMap = {};
  courses.forEach(course => {
    course.sections.forEach(sec => {
      if (userScheduleSelection[course.code] === sec.id) return;
      const secKey = `${course.code}__${sec.id}`;
      sec.slots.forEach(slot => {
        activeEvents.forEach(act => {
          if (act.code !== course.code && act.day === slot.day && Math.max(act.start, slot.start) < Math.min(act.end, slot.end)) {
            potentialConflictSections.add(secKey);
            if (!potentialConflictsMap[secKey]) potentialConflictsMap[secKey] = [];
            const dayName = dayNames[slot.day] || '';
            const overlapTimeStr = `${dayName} ${formatTimeMinutes(Math.max(act.start, slot.start))}–${formatTimeMinutes(Math.min(act.end, slot.end))}`;
            potentialConflictsMap[secKey].push({
              withCode: act.code,
              withTitle: act.title,
              withSection: act.sectionId,
              overlapTimeStr
            });
          }
        });
      });
    });
  });

  return {
    activeEvents,
    conflictingIndices,
    courseCodes: conflictingCourseCodes,
    sections: conflictingSections,
    potentialSections: potentialConflictSections,
    courseConflictsMap,
    sectionConflictsMap,
    potentialConflictsMap,
    eventConflictsMap
  };
}

function highlightConflictPartners(partnerCodes) {
  if (!partnerCodes || !partnerCodes.length) return;
  document.querySelectorAll('.sched-course-row').forEach(row => {
    if (partnerCodes.includes(row.dataset.courseCode)) {
      row.classList.add('sched-partner-focused');
    }
  });
  document.querySelectorAll('.sched-event-block').forEach(card => {
    if (partnerCodes.includes(card.dataset.courseCode)) {
      card.classList.add('sched-partner-focused');
    }
  });
}

function clearConflictPartners() {
  document.querySelectorAll('.sched-partner-focused').forEach(el => {
    el.classList.remove('sched-partner-focused');
  });
}

function highlightInterferingOnGrid(courseCode, sectionId) {
  clearInterferingHighlights();
  const course = getActiveCourses().find(c => c.code === courseCode);
  if (!course) return;
  const sec = course.sections.find(s => s.id === sectionId);
  if (!sec) return;

  const cards = document.querySelectorAll('.sched-event-block');
  cards.forEach(card => {
    if (card.dataset.courseCode === courseCode) return;

    const cDay = Number(card.dataset.day);
    const cStart = Number(card.dataset.start);
    const cEnd = Number(card.dataset.end);

    const interferes = sec.slots.some(slot => {
      return slot.day === cDay && Math.max(slot.start, cStart) < Math.min(slot.end, cEnd);
    });

    if (interferes) {
      card.classList.add('sched-event-interfered-hover');
    }
  });
}

function clearInterferingHighlights() {
  document.querySelectorAll('.sched-event-block.sched-event-interfered-hover').forEach(card => {
    card.classList.remove('sched-event-interfered-hover');
  });
}

function formatSlotTime(timeStr) {
  if (!timeStr) return '';
  let t = timeStr.replace(/–|-/g, '–');
  t = t.replace(/\s*AM\s*–/gi, '–');
  t = t.replace(/\s*PM\s*–/gi, '–');
  t = t.replace(/\s+(AM|PM)/gi, '$1');
  return t.trim();
}

function formatPillDesc(desc) {
  if (!desc) return '';
  if (desc.includes(' & ')) {
    const parts = desc.split(' & ');
    return parts.map(part => {
      let p = part.trim();
      let tag = '';
      const tagMatch = p.match(/\s*\((Lab|Lec|L)\)/i);
      if (tagMatch) {
        tag = tagMatch[1].toUpperCase() === 'L' ? 'Lec' : (tagMatch[1].charAt(0).toUpperCase() + tagMatch[1].slice(1).toLowerCase());
        p = p.replace(tagMatch[0], '').trim();
      }
      const match = p.match(/^([A-Za-z/]+)\s+(.+)$/);
      if (match) {
        const day = match[1];
        const time = formatSlotTime(match[2]);
        return `<span class="pill-slot-line"><span class="pill-day-slot">${day}</span> <span class="pill-time-slot">${time}</span>${tag ? ` <span class="pill-tag-slot">${tag}</span>` : ''}</span>`;
      }
      return `<span class="pill-slot-line">${formatSlotTime(p)}</span>`;
    }).join('');
  }
  const match = desc.match(/^([A-Za-z/]+)\s+(.+)$/);
  if (match) {
    const day = match[1];
    const time = formatSlotTime(match[2]);
    return `<span class="pill-day">${day}</span><span class="pill-time">${time}</span>`;
  }
  return `<span class="pill-time">${formatSlotTime(desc)}</span>`;
}

// ==========================================================================
// RENDER SIDEBAR LIST
// ==========================================================================
function renderScheduleSidebar() {
  const listEl = document.getElementById('sched-subject-list');
  if (!listEl) return;
  const savedSidebarScrollTop = listEl.scrollTop;

  const isFullWidth = isFullWidthBlockSchedule();
  if (isFullWidth) {
    listEl.innerHTML = '';
    return;
  }

  const courses = getActiveCourses();
  const sem = getActiveSemester();
  listEl.innerHTML = '';
  const activePreset = currentSchedulePreset || localStorage.getItem('tip_sched_active_preset') || '';
  listEl.setAttribute('data-active-preset', activePreset);

  if (courses.length === 0) {
    listEl.innerHTML = `
      <div class="sched-empty-term-card">
        <div class="sched-empty-term-icon">📋</div>
        <div class="sched-empty-term-title">No Subjects Configured</div>
        <div class="sched-empty-term-desc">No schedule or subjects have been added for <strong>${sem.name}</strong> yet.</div>
        <button type="button" class="sched-empty-term-btn" onclick="switchSemester('3rd-2nd')">Return to 3rd Year 2nd Sem</button>
      </div>
    `;
    return;
  }

  const conflicts = getScheduleConflicts();
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';

  const displayCourses = getVisibleCourses(courses);

  displayCourses.forEach(course => {
    const selectedSec = userScheduleSelection[course.code];
    const hasConflict = conflicts.courseCodes.has(course.code);
    const row = document.createElement('div');
    row.className = 'sched-course-row' + (selectedSec ? ' active' : '') + (hasConflict ? ' has-conflict' : '') + (course.isRetake ? ' is-retake' : '') + (course.isAdvance ? ' is-advance' : '') + (course.isEE ? ' is-ee' : '');
    row.dataset.courseCode = course.code;

    let pillsHtml = '';
    course.sections.forEach(sec => {
      const isAct = selectedSec === sec.id;
      const secKey = `${course.code}__${sec.id}`;
      const blockingPrereq = Object.keys(PREREQUISITE_DEPENDENTS).find(
        prereqCode => userScheduleSelection[prereqCode] && PREREQUISITE_DEPENDENTS[prereqCode].includes(course.code)
      );
      const selectedDependents = (PREREQUISITE_DEPENDENTS[course.code] || []).filter(
        depCode => Boolean(userScheduleSelection[depCode])
      );
      const isConflict = isAct && conflicts.sections.has(secKey);
      const isPotential = !isAct && (conflicts.potentialSections.has(secKey) || Boolean(blockingPrereq) || selectedDependents.length > 0);

      let pillClass = 'sched-pill';
      if (isAct) pillClass += ' active';
      if (isConflict) pillClass += ' sched-pill-conflict';
      if (isPotential) pillClass += ' sched-pill-potential-conflict';

      let pillConflictTitle = '';
      let pillPartnerCodes = [];
      if (isConflict) {
        const secConflicts = conflicts.sectionConflictsMap[secKey] || [];
        pillPartnerCodes = [...new Set(secConflicts.map(p => p.withCode))];
        const secSummaries = [...new Set(secConflicts.map(p => `• ${p.withTitle} (${p.withSection}) [${p.overlapTimeStr}]`))];
        if (secSummaries.length > 0) {
          pillConflictTitle = `\n\n⚠️ CONFLICTS WITH:\n${secSummaries.join('\n')}`;
        } else {
          pillConflictTitle = '\n⚠️ CONFLICT: Time slot overlaps with another selected subject!';
        }
      } else if (isPotential) {
        const potConflicts = conflicts.potentialConflictsMap[secKey] || [];
        pillPartnerCodes = [...new Set(potConflicts.map(p => p.withCode))];
        const potSummaries = [...new Set(potConflicts.map(p => `• ${p.withTitle} (${p.withSection}) [${p.overlapTimeStr}]`))];
        if (potSummaries.length > 0) {
          pillConflictTitle = `\n\n⚠️ Notice: Conflicts with:\n${potSummaries.join('\n')}`;
        }
        if (blockingPrereq) {
          if (!pillPartnerCodes.includes(blockingPrereq)) pillPartnerCodes.push(blockingPrereq);
          const prereqObj = getActiveCourses().find(c => c.code === blockingPrereq);
          const prereqName = prereqObj ? prereqObj.title : blockingPrereq;
          pillConflictTitle += `\n\n⚠️ Prerequisite rule: ${prereqName} (${blockingPrereq}) is currently selected. Selecting this section will automatically deselect ${prereqName}.`;
        }
        if (selectedDependents.length > 0) {
          selectedDependents.forEach(depCode => {
            if (!pillPartnerCodes.includes(depCode)) pillPartnerCodes.push(depCode);
          });
          const depTitles = selectedDependents.map(depCode => {
            const depCourse = getActiveCourses().find(c => c.code === depCode);
            return `${depCourse ? depCourse.title : depCode} (${depCode})`;
          }).join(', ');
          pillConflictTitle += `\n\n⚠️ Prerequisite rule: Selecting Heat Transfer will automatically deselect: ${depTitles}.`;
        } else if (!potSummaries.length && !blockingPrereq) {
          pillConflictTitle = '\n⚠️ Notice: This section conflicts with another selected subject';
        }
      }

      const activeStyle = (isAct && !isConflict)
        ? (isLight
            ? `background: ${course.color}15; border-color: ${course.color}; color: #1c1510; box-shadow: 0 1px 4px ${course.color}35;`
            : `background: ${course.color}28; border-color: ${course.border}; color: #fff; box-shadow: 0 0 8px ${course.color}40;`)
        : '';

      const secStyle = (isAct && !isConflict)
        ? (isLight
            ? `color: ${course.color}; font-weight: 800;`
            : `color: ${course.border}; font-weight: 800;`)
        : '';

      pillsHtml += `
        <button class="${pillClass}" 
                onclick="toggleScheduleSection('${course.code}', '${sec.id}')"
                onmouseenter="highlightConflictPartners(${JSON.stringify(pillPartnerCodes)}); highlightInterferingOnGrid('${course.code}', '${sec.id}')"
                onmouseleave="clearConflictPartners(); clearInterferingHighlights()"
                title="${course.title} (${course.code})
Section: ${sec.id} (${sec.desc})${sec.room ? `\nRoom: ${sec.room}` : ''}${pillConflictTitle}"
                style="${activeStyle}">
          <span class="pill-sec" style="${secStyle}">
            ${sec.id}${isConflict ? ' ⚠️' : ''}
          </span>
          <span class="pill-desc">${formatPillDesc(sec.desc)}</span>
        </button>
      `;
    });

    const dotStyle = isLight
      ? `background: ${course.color}; box-shadow: 0 0 4px ${course.color}60;`
      : `background: ${course.color}; box-shadow: 0 0 6px ${course.color};`;
    const titleStyle = isLight
      ? `color: ${course.color}; font-weight: 800;`
      : `color: ${course.border};`;

    row.innerHTML = `
      <div class="sched-course-header-new">
        <div class="sched-course-title-group">
          <span class="sched-course-dot" style="${dotStyle}"></span>
          <span class="sched-course-title-main" style="${titleStyle}">${course.title}</span>
        </div>
        <div class="sched-course-subgroup">
          <span class="sched-course-code-grey">${course.code}</span>
          <span class="sched-course-units-grey">&bull; ${course.units} ${course.units === 1 ? 'Unit' : 'Units'}</span>
          ${course.isRetake ? '<span class="sched-course-badge-type is-retake-badge">Retake</span>' : (course.isAdvance ? '<span class="sched-course-badge-type is-advance-badge">Advance</span>' : (course.isEE ? '<span class="sched-course-badge-type is-ee-badge">EE</span>' : ''))}
        </div>
      </div>
      <div class="sched-pills-row">${pillsHtml}</div>
    `;

    if (selectedSec) {
      const headerEl = row.querySelector('.sched-course-header-new');
      if (headerEl) {
        headerEl.style.cursor = 'pointer';
        headerEl.title = `${course.title} (${course.code}) is enrolled in section ${selectedSec}.\nDouble-click to remove from schedule.`;
        headerEl.addEventListener('dblclick', (e) => {
          e.preventDefault();
          e.stopPropagation();
          promptRemoveSubject(course.code);
        });
      }
    }

    listEl.appendChild(row);
  });
  listEl.scrollTop = savedSidebarScrollTop;
}

// ==========================================================================
// RENDER CALENDAR GRID
// ==========================================================================
function formatEventTitleHtml(title, tag) {
  if (tag) {
    return `${title} (${tag})`;
  }
  return title;
}

// ==========================================================================
// TIMESLOT SUBJECTS & SECTIONS POPUP CONTROLLER
// ==========================================================================
const DAY_FULL_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_SHORT_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

let currentSlotDay = 0;
let currentSlotTimeMin = 450;
let isSlotModalOpen = false;

function getSectionsAtSlot(day, timeMin, duration = 30) {
  const slotStart = timeMin;
  const slotEnd = timeMin + duration;
  const courses = getActiveCourses();
  const filteredCourses = getVisibleCourses(courses);

  const matches = [];

  filteredCourses.forEach(course => {
    course.sections.forEach(section => {
      const overlappingSlots = (section.slots || []).filter(slot => {
        return slot.day === day && slot.start < slotEnd && slot.end > slotStart;
      });

      if (overlappingSlots.length > 0) {
        const isEnrolled = userScheduleSelection[course.code] === section.id;
        const conflicts = getSectionConflictsWithSchedule(course.code, section);
        matches.push({
          course,
          section,
          overlappingSlots,
          isEnrolled,
          hasConflict: conflicts.length > 0,
          conflicts
        });
      }
    });
  });

  // Sort: currently enrolled first, then by course code, then section id
  matches.sort((a, b) => {
    if (a.isEnrolled && !b.isEnrolled) return -1;
    if (!a.isEnrolled && b.isEnrolled) return 1;
    if (a.course.code !== b.course.code) return a.course.code.localeCompare(b.course.code);
    return a.section.id.localeCompare(b.section.id);
  });

  return matches;
}

function getSectionConflictsWithSchedule(courseCode, section) {
  const activeEvents = [];
  const courses = getActiveCourses();
  courses.forEach(c => {
    if (c.code === courseCode) return; // Swapping sections of the same subject is not considered a collision with itself
    const secId = userScheduleSelection[c.code];
    if (!secId) return;
    const sec = c.sections.find(s => s.id === secId);
    if (!sec) return;
    sec.slots.forEach(slot => {
      activeEvents.push({
        code: c.code,
        title: c.title,
        sectionId: sec.id,
        day: slot.day,
        start: slot.start,
        end: slot.end,
        room: slot.room || sec.room || ''
      });
    });
  });

  const conflicts = [];
  (section.slots || []).forEach(slot => {
    activeEvents.forEach(ev => {
      if (slot.day === ev.day && Math.max(slot.start, ev.start) < Math.min(slot.end, ev.end)) {
        const overlapStart = Math.max(slot.start, ev.start);
        const overlapEnd = Math.min(slot.end, ev.end);
        const dayName = DAY_SHORT_NAMES[slot.day] || '';
        conflicts.push({
          withCode: ev.code,
          withTitle: ev.title,
          withSection: ev.sectionId,
          timeStr: `${dayName} ${formatTimeMinutes(overlapStart)}–${formatTimeMinutes(overlapEnd)}`
        });
      }
    });
  });

  return conflicts;
}

function openSlotModal(day, timeMin) {
  const modalEl = document.getElementById('sched-slot-modal');
  if (!modalEl) return;

  currentSlotDay = Math.max(0, Math.min(5, day));
  currentSlotTimeMin = Math.max(420, Math.min(1260, Math.floor(timeMin / 30) * 30));

  exitFocusMode();
  isModalOpen = true;
  isSlotModalOpen = true;
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');

  renderSlotModalContent(currentSlotDay, currentSlotTimeMin);
}

function closeSlotModal() {
  const modalEl = document.getElementById('sched-slot-modal');
  if (modalEl) {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
  }
  isSlotModalOpen = false;
  if (!isSemModalOpen && !pendingRemoveCourseCode) {
    isModalOpen = false;
  }
  resetIdleTimer();
}

function navigateSlotTime(deltaMin) {
  currentSlotTimeMin = Math.max(420, Math.min(1260, currentSlotTimeMin + deltaMin));
  renderSlotModalContent(currentSlotDay, currentSlotTimeMin);
}

function setSlotDay(newDay) {
  currentSlotDay = Math.max(0, Math.min(5, newDay));
  renderSlotModalContent(currentSlotDay, currentSlotTimeMin);
}

function renderSlotModalContent(day, timeMin) {
  const modalEl = document.getElementById('sched-slot-modal');
  if (!modalEl) return;

  const titleEl = document.getElementById('sched-slot-title');
  const subtitleEl = document.getElementById('sched-slot-subtitle');
  const pillsEl = document.getElementById('sched-slot-day-pills');
  const summaryEl = document.getElementById('sched-slot-summary-bar');
  const listEl = document.getElementById('sched-slot-classes-list');
  const prevBtn = document.getElementById('sched-slot-prev-btn');
  const nextBtn = document.getElementById('sched-slot-next-btn');

  const dayName = DAY_FULL_NAMES[day] || 'Day';
  const timeStartStr = formatTimeMinutes(timeMin);
  const timeEndStr = formatTimeMinutes(timeMin + 30);

  if (titleEl) titleEl.textContent = dayName;
  if (subtitleEl) subtitleEl.textContent = `${timeStartStr} – ${timeEndStr}`;

  if (prevBtn) prevBtn.disabled = timeMin <= 420;
  if (nextBtn) nextBtn.disabled = timeMin >= 1260;

  // Render Day Selector Pills
  if (pillsEl) {
    pillsEl.innerHTML = DAY_SHORT_NAMES.map((dName, idx) => {
      const isActive = idx === day;
      return `<button type="button" class="sched-slot-day-pill${isActive ? ' is-active' : ''}" data-day="${idx}">${dName}</button>`;
    }).join('');

    pillsEl.onclick = (e) => {
      const pill = e.target.closest('.sched-slot-day-pill');
      if (pill && pill.dataset.day !== undefined) {
        setSlotDay(parseInt(pill.dataset.day, 10));
      }
    };
  }

  // Get matching courses & sections for this day & time
  const matches = getSectionsAtSlot(day, timeMin, 30);

  if (summaryEl) {
    if (matches.length === 0) {
      summaryEl.innerHTML = `<span>0 Subjects Scheduled</span>`;
    } else {
      const enrolledCount = matches.filter(m => m.isEnrolled).length;
      summaryEl.innerHTML = `
        <span>${matches.length} ${matches.length === 1 ? 'Subject' : 'Subjects'} Available</span>
        ${enrolledCount > 0 ? `<span style="color: #22c55e;">${enrolledCount} Enrolled</span>` : ''}
      `;
    }
  }

  if (listEl) {
    if (matches.length === 0) {
      listEl.innerHTML = `
        <div class="sched-slot-empty">
          <div class="sched-slot-empty-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div class="sched-slot-empty-title">No Classes Scheduled</div>
          <div class="sched-slot-empty-desc">No subjects or sections are scheduled on <strong>${dayName}</strong> at <strong>${timeStartStr}</strong>.</div>
        </div>
      `;
      return;
    }

    listEl.innerHTML = matches.map(m => {
      const { course, section, isEnrolled, hasConflict, conflicts } = m;
      const cColor = course.border || course.color || '#38bdf8';
      const cCode = course.code;
      const secId = section.id;
      const units = course.units;
      const secSchedule = section.desc || '';
      const secRoom = section.room ? `Room ${section.room}` : '';

      let conflictWarning = '';
      if (hasConflict && !isEnrolled) {
        const first = conflicts[0];
        conflictWarning = `Conflicts with ${first.withCode} (${first.withSection})`;
      }

      return `
        <div class="sched-slot-item-card${isEnrolled ? ' is-enrolled' : ''}" style="--course-color: ${cColor}; --course-border: ${cColor};">
          <div class="sched-slot-item-top">
            <div class="sched-slot-item-title-group">
              <span class="sched-slot-item-code">${cCode}</span>
              <span class="sched-slot-item-title">${course.title}</span>
            </div>
            <div class="sched-slot-badges-row">
              <span class="sched-slot-sec-badge">${secId}</span>
              ${units ? `<span class="sched-slot-sec-badge" style="font-weight: 500;">${units} ${units === 1 ? 'Unit' : 'Units'}</span>` : ''}
            </div>
          </div>

          <div class="sched-slot-item-details">
            ${secSchedule ? `<span class="sched-slot-detail-item">📅 ${secSchedule}</span>` : ''}
            ${secRoom ? `<span class="sched-slot-detail-item">📍 ${secRoom}</span>` : ''}
          </div>

          <div class="sched-slot-item-bottom">
            <div class="sched-slot-item-status-wrapper">
              ${isEnrolled ? `
                <span class="sched-slot-status-pill is-enrolled">✓ Currently Enrolled</span>
              ` : (hasConflict ? `
                <span class="sched-slot-status-pill is-conflict" title="${conflictWarning}">⚠️ ${conflictWarning}</span>
              ` : `
                <span class="sched-slot-status-pill is-available">Available</span>
              `)}
            </div>

            <button type="button" class="sched-slot-action-btn ${isEnrolled ? 'btn-remove' : (hasConflict ? 'btn-switch' : 'btn-enroll')}"
              data-course-code="${cCode}" data-section-id="${secId}">
              ${isEnrolled ? 'Remove' : (userScheduleSelection[cCode] ? 'Switch Section' : 'Add to Schedule')}
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Attach click listeners to action buttons
    listEl.querySelectorAll('.sched-slot-action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.dataset.courseCode;
        const secId = btn.dataset.sectionId;
        if (!code || !secId) return;

        if (userScheduleSelection[code] === secId) {
          delete userScheduleSelection[code];
        } else {
          userScheduleSelection[code] = secId;
          enforcePrerequisiteRules(code);
        }
        saveScheduleCreatorState();
        renderScheduleView();
        renderSlotModalContent(currentSlotDay, currentSlotTimeMin);
      });
    });
  }
}
window.openSlotModal = openSlotModal;
window.closeSlotModal = closeSlotModal;

function renderScheduleGrid() {
  const gridEl = document.getElementById('sched-calendar-grid');
  if (!gridEl) return;

  const { activeEvents, conflictingIndices: conflicts, eventConflictsMap } = getScheduleConflicts();

  let earliestSlotStart = 450; // 7:30 AM default
  let latestSlotEnd = 990;     // 4:30 PM default

  if (activeEvents.length > 0) {
    earliestSlotStart = Math.min(...activeEvents.map(e => e.start));
    latestSlotEnd = Math.max(...activeEvents.map(e => e.end));
  }

  const startMin = Math.floor(earliestSlotStart / 30) * 30;
  const endMin = Math.ceil(latestSlotEnd / 30) * 30;
  const totalSteps = Math.ceil((endMin - startMin) / 30);

  const hasSaturday = activeEvents.some(e => e.day === 5);
  document.body.classList.toggle('sched-show-saturday', hasSaturday);
  const numDays = hasSaturday ? 6 : 5;

  gridEl.innerHTML = '';
  gridEl.style.gridTemplateRows = `repeat(${totalSteps}, minmax(0, 1fr))`;
  gridEl.style.height = '100%';
  gridEl.style.minHeight = '0';
  gridEl.style.maxHeight = '100%';

  // Time labels and slot lines
  for (let step = 0; step < totalSteps; step++) {
    const currMin = startMin + step * 30;
    const h = Math.floor(currMin / 60);
    const m = currMin % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h > 12 ? h - 12 : (h === 0 ? 12 : h);

    const timeEl = document.createElement('div');
    timeEl.className = 'sched-time-label';
    timeEl.style.gridColumn = '1';
    timeEl.style.gridRow = `${step + 1}`;
    timeEl.title = `Click to view classes at ${displayH}:${m === 0 ? '00' : m} ${ampm}`;
    timeEl.innerHTML = `<span class="time-hm">${displayH}:${m === 0 ? '00' : m}</span><span class="time-ampm"> ${ampm}</span>`;
    timeEl.addEventListener('click', () => {
      openSlotModal(currentSlotDay || 0, currMin);
    });
    gridEl.appendChild(timeEl);

    for (let d = 0; d < numDays; d++) {
      const slotEl = document.createElement('div');
      slotEl.className = 'sched-grid-slot';
      slotEl.style.gridColumn = `${d + 2}`;
      slotEl.style.gridRow = `${step + 1}`;
      slotEl.dataset.day = d;
      slotEl.dataset.timeMin = currMin;
      slotEl.title = `${DAY_FULL_NAMES[d]} ${displayH}:${m === 0 ? '00' : m} ${ampm} — Click to view classes`;
      slotEl.addEventListener('click', (e) => {
        e.stopPropagation();
        openSlotModal(d, currMin);
      });
      gridEl.appendChild(slotEl);
    }
  }

  // Instructive Empty State on Empty Timetable Grid
  if (activeEvents.length === 0) {
    gridEl.style.position = 'relative';
    const guide = document.createElement('div');
    guide.className = 'sched-grid-empty-guide';
    const is3rd2nd = activeSemesterId === '3rd-2nd';
    const presetLabel = activeSemesterId === '3rd-1st' ? 'ME31S1' : (is3rd2nd ? 'S1' : 'Choice A');
    guide.innerHTML = `
      <h4>Your Timetable is Empty</h4>
      <p>Choose a section preset from the bar below or click any time slot to browse and enroll classes.</p>
      <button type="button" class="sched-grid-empty-btn" onclick="applySchedulePreset('A')">Load ${presetLabel} Preset</button>
    `;
    gridEl.appendChild(guide);
  }

  // Active Events
  activeEvents.forEach((ev, idx) => {
    const startStep = Math.floor((ev.start - startMin) / 30) + 1;
    const spanSteps = Math.ceil((ev.end - ev.start) / 30);
    const col = ev.day + 2;
    const isConflict = conflicts.has(idx);

    const is1Hr = spanSteps <= 2;
    const card = document.createElement('div');
    card.className = 'sched-event-block'
      + (isConflict ? ' sched-event-conflict' : '')
      + (is1Hr ? ' sched-event-span-1hr' : '')
      + (window._hcAnimateGridBlocks ? ' hc-block-in' : '');
    if (window._hcAnimateGridBlocks) {
      card.style.setProperty('--hc-delay', `${Math.min(idx * 16, 160)}ms`);
    }
    card.style.gridColumn = `${col}`;
    card.style.gridRow = `${startStep} / span ${spanSteps}`;
    card.dataset.courseCode = ev.code;
    card.dataset.sectionId = ev.sectionId;
    card.dataset.day = ev.day;
    card.dataset.start = ev.start;
    card.dataset.end = ev.end;
    card.dataset.spanSteps = spanSteps;
    card.dataset.duration = ev.end - ev.start;

    card.style.background = ev.color;
    card.style.borderLeftColor = isConflict ? '#f43f5e' : ev.border;

    if (isConflict) {
      card.style.opacity = '0.65';
      const partners = (eventConflictsMap && eventConflictsMap[idx]) || [];
      const partnerCodes = [...new Set(partners.map(p => p.withCode))];

      card.addEventListener('mouseenter', () => {
        if (partnerCodes.length > 0) highlightConflictPartners(partnerCodes);
      });
      card.addEventListener('mouseleave', () => {
        clearConflictPartners();
      });
    }

    card.innerHTML = `
      <div class="sched-event-title-main">${formatEventTitleHtml(ev.title, ev.tag)}</div>
      <div class="sched-event-meta">
        <span class="sched-event-sec-badge">${ev.sectionId}</span>
        ${ev.room ? `<span class="sched-event-room">${ev.room}</span>` : ''}
      </div>
    `;

    let partnerSummaries = [];
    if (isConflict && eventConflictsMap && eventConflictsMap[idx]) {
      const partners = eventConflictsMap[idx];
      partnerSummaries = [...new Set(partners.map(p => `• ${p.withTitle} (${p.withSection}) [${p.overlapTimeStr}]`))];
    }

    const conflictText = partnerSummaries.length > 0
      ? `\n\n⚠️ CONFLICTS WITH:\n${partnerSummaries.join('\n')}`
      : (isConflict ? '\n\n⚠️ WARNING: Active time conflict with another enrolled subject!' : '');

    card.title = `${ev.title}\nSection: ${ev.sectionId}${ev.room ? `\nRoom: ${ev.room}` : ''}\nTime: ${formatTimeMinutes(ev.start)} - ${formatTimeMinutes(ev.end)}${conflictText}\n\n(Double-click to remove from schedule)`;

    // Single-click to open timeslot classes popup; double-click to prompt subject removal
    let cardClickTimer = null;
    card.addEventListener('click', (e) => {
      const rect = card.getBoundingClientRect();
      const clickRatio = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
      const clickedExactMin = ev.start + clickRatio * (ev.end - ev.start);
      const clickedSlotMin = Math.floor(clickedExactMin / 30) * 30;

      if (e.detail === 1) {
        cardClickTimer = setTimeout(() => {
          openSlotModal(ev.day, clickedSlotMin);
        }, 220);
      } else if (e.detail === 2) {
        clearTimeout(cardClickTimer);
      }
    });

    card.addEventListener('dblclick', (e) => {
      e.preventDefault();
      e.stopPropagation();
      clearTimeout(cardClickTimer);
      promptRemoveSubject(ev.code);
    });

    // Touchscreen double-tap support (guarded against pinch gestures and dragging)
    let lastTapTime = 0;
    let cardTouchMoved = false;
    let cardTouchStartX = 0;
    let cardTouchStartY = 0;

    card.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length > 1) {
        cardTouchMoved = true;
        return;
      }
      cardTouchMoved = false;
      if (e.touches && e.touches.length === 1) {
        cardTouchStartX = e.touches[0].clientX;
        cardTouchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    card.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 1) {
        cardTouchMoved = true;
        return;
      }
      if (e.touches && e.touches.length === 1) {
        const dx = Math.abs(e.touches[0].clientX - cardTouchStartX);
        const dy = Math.abs(e.touches[0].clientY - cardTouchStartY);
        if (dx > 8 || dy > 8) {
          cardTouchMoved = true;
        }
      }
    }, { passive: true });

    let cardTouchTimer = null;
    card.addEventListener('touchend', (e) => {
      if (cardTouchMoved || (typeof pinchCooldownUntil !== 'undefined' && Date.now() < pinchCooldownUntil)) {
        lastTapTime = 0;
        return;
      }
      const now = Date.now();
      if (now - lastTapTime < 320) {
        e.preventDefault();
        e.stopPropagation();
        clearTimeout(cardTouchTimer);
        promptRemoveSubject(ev.code);
        lastTapTime = 0;
      } else {
        lastTapTime = now;
        const touchY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : cardTouchStartY;
        const rect = card.getBoundingClientRect();
        const clickRatio = Math.max(0, Math.min(1, (touchY - rect.top) / (rect.height || 1)));
        const clickedExactMin = ev.start + clickRatio * (ev.end - ev.start);
        const clickedSlotMin = Math.floor(clickedExactMin / 30) * 30;
        cardTouchTimer = setTimeout(() => {
          openSlotModal(ev.day, clickedSlotMin);
        }, 320);
      }
    }, { passive: false });

    gridEl.appendChild(card);
  });

  requestAnimationFrame(() => {
    fitScheduleEventTitles();
    setTimeout(fitScheduleEventTitles, 50);
  });
}

const titleMeasureCanvas = document.createElement('canvas');
const titleMeasureCtx = titleMeasureCanvas.getContext('2d');

function isCompactLandscape() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(orientation: landscape) and (max-height: 520px) and (min-width: 640px)').matches;
  }
  return window.innerWidth > window.innerHeight && window.innerHeight <= 520 && window.innerWidth >= 640;
}

function isMobileLayout() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(max-width: 768px), (max-width: 850px) and (orientation: portrait)').matches;
  }
  const isPortrait = window.innerHeight > window.innerWidth;
  return window.innerWidth <= 768 || (window.innerWidth <= 850 && isPortrait);
}

function fitScheduleEventTitles() {
  const isMobile = isMobileLayout();
  const isCompactLand = isCompactLandscape();
  const isZen = document.body.classList.contains('sched-focus-autohide');
  const isLype = document.body.classList.contains('sched-lype-active');
  const isExpanded = isZen || isLype;
  const cards = document.querySelectorAll('.sched-event-block');

  cards.forEach(card => {
    const titleEl = card.querySelector('.sched-event-title-main');
    const metaEl = card.querySelector('.sched-event-meta');
    const maxH = card.clientHeight;
    const maxW = card.clientWidth;
    if (maxH <= 0 || maxW <= 0) return;

    const spanSteps = parseInt(card.dataset.spanSteps, 10) || (card.classList.contains('sched-event-span-1hr') ? 2 : 4);

    // 1. Proportional sizing for section badge and room number (metaEl)
    if (metaEl) {
      metaEl.style.removeProperty('font-size');
      const badgeEl = metaEl.querySelector('.sched-event-sec-badge');
      const roomEl = metaEl.querySelector('.sched-event-room');
      if (badgeEl) badgeEl.style.removeProperty('font-size');
      if (roomEl) roomEl.style.removeProperty('font-size');

      let maxMeta;
      let minMeta;
      if (isCompactLand) {
        maxMeta = spanSteps <= 2 ? 6.5 : 7.2;
        minMeta = 3.8;
      } else if (isMobile) {
        maxMeta = spanSteps <= 2 ? 6.5 : 7.5;
        minMeta = 3.6;
      } else if (isExpanded) {
        if (spanSteps <= 2) maxMeta = 14.5;
        else if (spanSteps <= 3) maxMeta = 17.0;
        else maxMeta = 19.0;
        minMeta = 9.0;
      } else {
        // Regular Desktop & iPad
        const isTablet = window.innerWidth <= 1199;
        if (spanSteps <= 2) maxMeta = isTablet ? 10.5 : 11.5;
        else if (spanSteps <= 3) maxMeta = isTablet ? 12.0 : 13.0;
        else if (spanSteps <= 4) maxMeta = isTablet ? 13.5 : 14.5;
        else maxMeta = isTablet ? 14.5 : 15.5;
        minMeta = isTablet ? 6.5 : 8.5;
      }

      let metaSize = maxMeta;
      const setMetaSize = (sz) => {
        metaEl.style.setProperty('font-size', sz + 'px', 'important');
        if (badgeEl) badgeEl.style.setProperty('font-size', sz + 'px', 'important');
        if (roomEl) roomEl.style.setProperty('font-size', sz + 'px', 'important');
      };
      setMetaSize(metaSize);

      const computedCard = window.getComputedStyle(card);
      const padLeft = parseFloat(computedCard.paddingLeft) || 0;
      const padRight = parseFloat(computedCard.paddingRight) || 0;
      const innerCardW = Math.max(0, card.clientWidth - padLeft - padRight);

      const checkMetaOverflow = () => {
        const isWrapped = window.getComputedStyle(metaEl).flexWrap === 'wrap';
        if (isWrapped) {
          if (badgeEl && badgeEl.offsetWidth > innerCardW + 0.5) return true;
          if (roomEl && roomEl.offsetWidth > innerCardW + 0.5) return true;
          return false;
        }
        if (metaEl.scrollWidth > innerCardW + 0.5) return true;
        if (roomEl && roomEl.scrollWidth > roomEl.clientWidth + 0.5) return true;
        return false;
      };

      while (checkMetaOverflow() && metaSize > minMeta) {
        metaSize = Math.max(minMeta, Math.round((metaSize - 0.25) * 100) / 100);
        setMetaSize(metaSize);
      }
    }

    // Shrink-to-fit title so each word fits horizontally without clipping or breaking mid-word,
    // and all wrapped lines fit cleanly within the card height.
    if (titleEl) {
      titleEl.style.removeProperty('font-size');
      const computedCard = window.getComputedStyle(card);
      const padLeft = parseFloat(computedCard.paddingLeft) || 0;
      const padRight = parseFloat(computedCard.paddingRight) || 0;
      const padTop = parseFloat(computedCard.paddingTop) || 0;
      const padBottom = parseFloat(computedCard.paddingBottom) || 0;
      const innerCardW = Math.max(0, card.clientWidth - padLeft - padRight);
      const innerCardH = Math.max(0, card.clientHeight - padTop - padBottom);
      const metaH = metaEl ? metaEl.offsetHeight : 0;
      const maxTitleH = Math.max(6, innerCardH - metaH - 2);

      const defaultSize = isExpanded
        ? (isMobile || isCompactLand ? 10 : 16)
        : (isCompactLand ? 8.5 : (isMobile ? 10 : 14));
      let currentSize = parseFloat(window.getComputedStyle(titleEl).fontSize) || defaultSize;
      const minSize = isCompactLand ? 4.2 : (isMobile ? 3.6 : 8.0);

      const words = (titleEl.innerText || titleEl.textContent).trim().split(/\s+/).filter(Boolean);

      const checkWordOverflow = () => {
        if (words.length > 0 && titleMeasureCtx) {
          titleMeasureCtx.font = `800 ${currentSize}px sans-serif`;
          for (let i = 0; i < words.length; i++) {
            if (titleMeasureCtx.measureText(words[i]).width > innerCardW) return true;
          }
        }
        if (titleEl.scrollHeight > maxTitleH + 0.5) return true;
        if (card.scrollHeight > card.clientHeight + 1) return true;
        return false;
      };

      while (checkWordOverflow() && currentSize > minSize) {
        currentSize = Math.max(minSize, Math.round((currentSize - 0.25) * 100) / 100);
        titleEl.style.setProperty('font-size', currentSize + 'px', 'important');
      }
    }
  });
}

function formatTimeMinutes(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  const dh = h > 12 ? h - 12 : (h === 0 ? 12 : h);
  return `${dh}:${m === 0 ? '00' : m} ${ampm}`;
}

function updateScheduleStats() {
  const courses = getActiveCourses();
  const sem = getActiveSemester();

  let regularCourseCount = 0;
  let totalAvailableUnits = 0;
  let enrolledUnits = 0;
  let count = 0;

  const isLypeActive = isLypeSelected();
  const isJianActive = isJianSelected();
  if (isLypeActive) {
    const eeCourses = courses.filter(c => c.isEE);
    regularCourseCount = eeCourses.length;
    totalAvailableUnits = eeCourses.reduce((sum, c) => sum + c.units, 0);
  } else if (isJianActive) {
    const jianCourses = courses.filter(c => c.isJian);
    regularCourseCount = jianCourses.length;
    totalAvailableUnits = jianCourses.reduce((sum, c) => sum + c.units, 0);
  } else {
    courses.forEach(c => {
      if (!c.isRetake && !c.isAdvance && !c.isEE && !c.isJian) {
        regularCourseCount++;
        totalAvailableUnits += c.units;
      }
    });
  }

  courses.forEach(c => {
    if (userScheduleSelection[c.code]) {
      enrolledUnits += c.units;
      count++;
    }
  });

  const statCourses = document.getElementById('sched-stat-courses');
  const statUnits = document.getElementById('sched-stat-units');
  if (statCourses) hcSetOdometer(statCourses, `${count} / ${regularCourseCount}`);
  if (statUnits) hcSetOdometer(statUnits, `${enrolledUnits} / ${totalAvailableUnits}`);

  const conflictsData = typeof getScheduleConflicts === 'function' ? getScheduleConflicts() : null;
  const conflictCount = conflictsData && conflictsData.courseCodes ? conflictsData.courseCodes.size : 0;
  const loadPct = regularCourseCount > 0 ? Math.max(0, Math.min(100, Math.round((count / regularCourseCount) * 100))) : 0;
  const isFullClean = regularCourseCount > 0 && count >= regularCourseCount && conflictCount === 0;
  const isNearLoad = !isFullClean && conflictCount === 0 && loadPct >= 75;

  const semTrigger = document.getElementById('sched-sem-selector-trigger');
  if (semTrigger) {
    semTrigger.style.setProperty('--load-pct', `${loadPct}%`);
    semTrigger.classList.toggle('has-conflicts', conflictCount > 0);
    semTrigger.classList.toggle('is-load-complete', isFullClean);
    semTrigger.classList.toggle('is-near-load', isNearLoad);

    const remCourses = Math.max(0, regularCourseCount - count);
    const remUnits = Math.max(0, totalAvailableUnits - enrolledUnits);
    const zeigarnikCue = conflictCount > 0
      ? `${conflictCount} conflicting subject${conflictCount === 1 ? '' : 's'} to resolve`
      : (isFullClean
        ? 'Full conflict-free schedule!'
        : (remCourses > 0 ? `${remCourses} subject${remCourses === 1 ? '' : 's'} (${remUnits} units) left` : 'Switch Semester'));

    if (isLypeActive || isJianActive) {
      semTrigger.removeAttribute('role');
      semTrigger.removeAttribute('tabindex');
      semTrigger.setAttribute('title', `Semester switching is locked on Lype/Jian presets • ${zeigarnikCue}`);
      semTrigger.setAttribute('aria-label', 'Semester switching unavailable on custom preset');
      semTrigger.style.cursor = 'default';
      semTrigger.style.pointerEvents = 'auto';
    } else {
      semTrigger.setAttribute('role', 'button');
      semTrigger.setAttribute('tabindex', '0');
      semTrigger.setAttribute('title', `Switch Semester • ${zeigarnikCue}`);
      semTrigger.setAttribute('aria-label', 'Switch Semester');
      semTrigger.style.removeProperty('cursor');
      semTrigger.style.removeProperty('pointer-events');
    }

    // Peak-End Rule: celebrate when crossing into a full conflict-free schedule for the active semester
    if (typeof window._hcSchedLastSem === 'undefined') {
      window._hcSchedLastSem = activeSemesterId;
      window._hcSchedWasFullClean = isFullClean;
    } else if (window._hcSchedLastSem !== activeSemesterId) {
      window._hcSchedLastSem = activeSemesterId;
      window._hcSchedWasFullClean = isFullClean;
    } else {
      if (isFullClean && !window._hcSchedWasFullClean) {
        hcTriggerLiquidSlosh(semTrigger);
        hcConfettiBurst(semTrigger);
        hcShowToast(`Schedule complete — ${count} subjects, ${enrolledUnits} units, 0 conflicts!`, 'success');
      }
      window._hcSchedWasFullClean = isFullClean;
    }
  }

  // Explain Clear All disabled state when nothing is enrolled
  const btnClearAll = document.getElementById('btn-sched-clear-all');
  if (btnClearAll) {
    const hasAnyEnrolled = count > 0;
    btnClearAll.classList.toggle('is-disabled-action', !hasAnyEnrolled);
    btnClearAll.setAttribute('aria-disabled', hasAnyEnrolled ? 'false' : 'true');
    btnClearAll.title = hasAnyEnrolled
      ? 'Deselect all enrolled sections'
      : 'Nothing to clear — enroll a class or load a preset first';
  }

  // Dynamic preset button labels and states across all terms
  const btnA = document.getElementById('btn-preset-choice-a');
  const btnB = document.getElementById('btn-preset-choice-b');
  const btnC = document.getElementById('btn-preset-choice-c');
  const btnMarinell = document.getElementById('btn-preset-marinell');
  const btnJoshuaKarl = document.getElementById('btn-preset-joshua-karl');
  const btnAndrei = document.getElementById('btn-preset-andrei');
  const btnLype = document.getElementById('btn-preset-lype');
  const btnJian = document.getElementById('btn-preset-jian');
  const semBadge = document.getElementById('sched-presets-sem-badge');
  if (semBadge && sem) {
    semBadge.textContent = sem.name;
  }
  const is3rd1st = activeSemesterId === '3rd-1st';
  const is3rd2nd = activeSemesterId === '3rd-2nd';
  const hasPresets = courses.length > 0;
  const setPresetVisible = (btn, visible, enabled = visible) => {
    if (!btn) return;
    btn.classList.toggle('is-hidden-preset', !visible);
    btn.style.display = visible ? '' : 'none';
    btn.style.opacity = enabled ? '' : '0.4';
    btn.style.pointerEvents = enabled ? '' : 'none';
  };
  if (btnA) {
    setPresetVisible(btnA, true, hasPresets);
    btnA.textContent = is3rd1st ? 'ME31S1' : (is3rd2nd ? 'S1' : 'Choice A');
  }
  if (btnB) {
    setPresetVisible(btnB, !is3rd1st, hasPresets);
    btnB.textContent = is3rd2nd ? 'S2' : 'Choice B';
  }
  if (btnC) {
    const showC = activeSemesterId === '4th-1st' || activeSemesterId === '4th-2nd';
    setPresetVisible(btnC, showC, hasPresets && showC);
    if (showC) {
      btnC.textContent = 'Choice C';
    }
  }
  const show3rd2ndPeople = hasPresets && is3rd2nd;
  [btnMarinell, btnJoshuaKarl, btnAndrei, btnLype, btnJian].forEach(btn => {
    setPresetVisible(btn, show3rd2ndPeople);
  });

  // Detect active preset for corner button label and active highlight
  const activePresetName = getActivePresetName();

  // Highlight active preset in toolbar buttons
  [btnA, btnB, btnC, btnMarinell, btnJoshuaKarl, btnAndrei, btnLype, btnJian].forEach(b => {
    if (b) b.classList.remove('is-active-preset');
  });
  if ((activePresetName === 'S1' || activePresetName === 'ME31S1' || activePresetName === 'Choice A') && btnA) btnA.classList.add('is-active-preset');
  else if ((activePresetName === 'S2' || activePresetName === 'Choice B') && btnB) btnB.classList.add('is-active-preset');
  else if (activePresetName === 'Choice C' && btnC) btnC.classList.add('is-active-preset');
  else if (activePresetName === 'Marinell' && btnMarinell) btnMarinell.classList.add('is-active-preset');
  else if (activePresetName === 'Joshua & Karl' && btnJoshuaKarl) {
    btnJoshuaKarl.classList.add('is-active-preset');
  } else if (activePresetName === 'Andrei' && btnAndrei) btnAndrei.classList.add('is-active-preset');
  else if (activePresetName === 'Lype' && btnLype) btnLype.classList.add('is-active-preset');
  else if (activePresetName === 'Jian' && btnJian) btnJian.classList.add('is-active-preset');

  // Update Zen Mode Top Row Schedule Name
  const zenBanner = document.getElementById('sched-zen-preset-banner');
  const zenPresetName = document.getElementById('sched-zen-preset-name');
  if (zenBanner && zenPresetName) {
    const schedName = activePresetName || currentSchedulePreset || (Object.keys(userScheduleSelection).length > 0 ? 'Custom Schedule' : 'Select Section');
    if (zenPresetName.dataset.prevName && zenPresetName.dataset.prevName !== schedName) {
      hcAnimateTextDecode(zenPresetName, schedName);
    } else {
      zenPresetName.textContent = schedName;
    }
    zenPresetName.dataset.prevName = schedName;
    zenBanner.setAttribute('data-has-preset', 'true');
    zenBanner.setAttribute('title', `Schedule: ${schedName} (Tap to change)`);
  }

  // Highlight active preset in Zen popup list items
  const zenPopup = document.getElementById('sched-zen-presets-popup');
  if (zenPopup) {
    const semBadge = document.getElementById('sched-zen-popup-sem-badge');
    if (semBadge && sem) {
      semBadge.textContent = sem.name;
    }
    const popupItems = zenPopup.querySelectorAll('.sched-zen-popup-item[data-preset]');
    popupItems.forEach(item => {
      const p = item.dataset.preset;
      if (p === 'S1') {
        const nameEl = item.querySelector('.sched-zen-popup-item-name');
        if (nameEl) nameEl.textContent = is3rd1st ? 'ME31S1' : 'S1';
      } else if (p === 'S2') {
        item.style.display = is3rd1st ? 'none' : '';
      } else if (['Marinell', 'Joshua & Karl', 'Andrei', 'Lype', 'Jian'].includes(p)) {
        item.style.display = is3rd2nd ? '' : 'none';
      }
      const isMatch = (p === activePresetName) || (p === currentSchedulePreset) || (is3rd1st && p === 'S1' && activePresetName === 'ME31S1');
      if (isMatch) {
        item.classList.add('is-active-preset');
      } else {
        item.classList.remove('is-active-preset');
      }
    });
  }
}

// ==========================================================================
// THEME SWITCHING & PERSISTENCE (AUTO-DETECT SYSTEM LIGHT / DARK MODE)
// ==========================================================================
function getSystemTheme() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function initTheme() {
  const isExplicit = localStorage.getItem('tip_sched_theme_explicit') === 'true';
  const savedTheme = localStorage.getItem('tip_sched_theme');
  const initialTheme = (isExplicit && savedTheme) ? savedTheme : getSystemTheme();
  updateThemeUI(initialTheme, false);

  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || getSystemTheme();
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      hcRunDarkModeWipe(themeToggleBtn, () => {
        updateThemeUI(nextTheme, true);
        renderScheduleView();
        const iconEl = document.getElementById('theme-icon');
        if (iconEl) {
          iconEl.classList.remove('hc-icon-crossfade');
          void iconEl.offsetWidth;
          iconEl.classList.add('hc-icon-crossfade');
        }
      });
    });
  }

  // Real-time listener: automatically adjust if system dark/light mode toggles (unless user explicitly locked it)
  if (window.matchMedia) {
    const colorSchemeMedia = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e) => {
      const userLocked = localStorage.getItem('tip_sched_theme_explicit') === 'true';
      if (!userLocked) {
        const detected = e.matches ? 'dark' : 'light';
        updateThemeUI(detected, false);
        renderScheduleView();
      }
    };
    if (colorSchemeMedia.addEventListener) {
      colorSchemeMedia.addEventListener('change', handleSystemThemeChange);
    } else if (colorSchemeMedia.addListener) {
      colorSchemeMedia.addListener(handleSystemThemeChange);
    }
  }
}

function updateThemeUI(theme, isUserManual = false) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    if (isUserManual) {
      localStorage.setItem('tip_sched_theme', theme);
      localStorage.setItem('tip_sched_theme_explicit', 'true');
    }
  } catch (e) {}

  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    themeToggleBtn.innerHTML = theme === 'dark'
      ? `<svg id="theme-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
        </svg>`
      : `<svg id="theme-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
  }
}

// ==========================================================================
// POP-UP BRAND NAVIGATION CONTROLLER (Compact Dock Menu)
// ==========================================================================
function initBrandNavPopup() {
  const trigger = document.getElementById('brand-nav-trigger');
  const popup = document.getElementById('brand-nav-popup');

  if (!trigger || !popup) return;

  let backdrop = document.getElementById('brand-nav-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'brand-nav-backdrop';
    backdrop.className = 'brand-nav-backdrop';
    document.body.appendChild(backdrop);
  }
  if (popup.parentElement !== document.body) {
    document.body.appendChild(popup);
  }

  const HOLD_DELAY_MS = 450;
  let holdTimer = null;
  let longPressTriggered = false;
  let isPressed = false;
  let suppressNextClick = false;
  let startX = 0;
  let startY = 0;

  function clearHoldTimer() {
    if (holdTimer !== null) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  function resetPressState() {
    clearHoldTimer();
    isPressed = false;
  }

  function togglePopup(open) {
    const willOpen = open !== undefined ? open : !popup.classList.contains('is-open');
    if (!willOpen) {
      popup.classList.remove('show-finance');
    }
    popup.classList.toggle('is-open', willOpen);
    backdrop.classList.toggle('is-open', willOpen);
    popup.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
    trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  backdrop.addEventListener('click', () => togglePopup(false));

  // Prevent native long-press text selection, magnifier, and callout on touch/mouse
  trigger.addEventListener('touchstart', (e) => {
    if (e.cancelable) e.preventDefault();
  }, { passive: false });

  trigger.addEventListener('selectstart', (e) => {
    e.preventDefault();
  });

  trigger.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  trigger.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  trigger.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'mouse') {
      e.preventDefault();
    }
    clearHoldTimer();
    isPressed = true;
    longPressTriggered = false;
    startX = e.clientX;
    startY = e.clientY;

    holdTimer = setTimeout(() => {
      holdTimer = null;
      isPressed = false;
      longPressTriggered = true;
      popup.classList.add('show-finance');
      togglePopup(true);
      if (navigator.vibrate) {
        try { navigator.vibrate(15); } catch (_) {}
      }
    }, HOLD_DELAY_MS);
  });

  trigger.addEventListener('pointermove', (e) => {
    if (!isPressed || holdTimer === null) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 12) {
      resetPressState();
    }
  });

  trigger.addEventListener('pointerup', (e) => {
    if (!isPressed) return;
    const wasHold = longPressTriggered;
    resetPressState();
    if (!wasHold && e.pointerType !== 'mouse') {
      suppressNextClick = true;
      setTimeout(() => { suppressNextClick = false; }, 400);
      const willOpen = !popup.classList.contains('is-open');
      if (willOpen) {
        popup.classList.remove('show-finance');
      }
      togglePopup(willOpen);
    }
  });

  trigger.addEventListener('pointercancel', resetPressState);
  trigger.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') {
      resetPressState();
    }
  });

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (longPressTriggered || suppressNextClick) {
      longPressTriggered = false;
      suppressNextClick = false;
      return;
    }
    const willOpen = !popup.classList.contains('is-open');
    if (willOpen) {
      popup.classList.remove('show-finance');
    }
    togglePopup(willOpen);
  });

  const handleOutsideClose = (e) => {
    if (popup.classList.contains('is-open')) {
      if (!popup.contains(e.target) && !trigger.contains(e.target)) {
        togglePopup(false);
      }
    }
  };

  document.addEventListener('click', handleOutsideClose);
  document.addEventListener('pointerdown', handleOutsideClose);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('is-open')) {
      togglePopup(false);
      trigger.focus();
    }
  });
}

// ==========================================================================
// FULL-SCREEN BRAND PORTAL MODAL (Shown only when freshly joining via shared link)
// ==========================================================================
function initSharedLinkFullscreenModal() {
  const fullModal = document.getElementById('brand-nav-fullscreen-modal');
  if (!fullModal) return;

  // Open full-screen popup when joining via shared link or direct visit
  const urlParams = new URLSearchParams(window.location.search);
  const hash = window.location.hash;
  const isDirectSwitch = urlParams.get('switch') === '1' || hash === '#app';

  function closeFullModal() {
    fullModal.classList.remove('is-open');
    fullModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('brand-nav-modal-open');
  }

  if (!isDirectSwitch) {
    fullModal.classList.add('is-open');
    fullModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('brand-nav-modal-open');
  }

  fullModal.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    closeFullModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fullModal.classList.contains('is-open')) {
      closeFullModal();
    }
  });
}

// ==========================================================================
// ZEN MODE PRESETS POP-UP TOGGLE CONTROLLER
// ==========================================================================
function initZenPresetsPopup() {
  const banner = document.getElementById('sched-zen-preset-banner');
  const popup = document.getElementById('sched-zen-presets-popup');
  const gridHeader = document.querySelector('.sched-grid-header');
  if (!popup) return;

  function togglePopup(forceState) {
    const willOpen = forceState !== undefined ? forceState : !popup.classList.contains('is-open');
    if (willOpen) {
      popup.classList.add('is-open');
      popup.setAttribute('aria-hidden', 'false');
      if (banner) banner.setAttribute('aria-expanded', 'true');
    } else {
      popup.classList.remove('is-open');
      popup.setAttribute('aria-hidden', 'true');
      if (banner) banner.setAttribute('aria-expanded', 'false');
    }
  }

  if (banner) {
    banner.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      togglePopup();
    });
  }

  if (gridHeader) {
    gridHeader.addEventListener('click', (e) => {
      // In Zen mode when person banner is disregarded (e.g. S1 or S2), tapping header opens section popup
      if (document.body.classList.contains('sched-focus-autohide')) {
        const isBannerShown = banner && banner.getAttribute('data-has-person') === 'true';
        if (!isBannerShown) {
          e.preventDefault();
          e.stopPropagation();
          togglePopup();
        }
      }
    });
  }

  popup.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = e.target.closest('.sched-zen-popup-item');
    if (!item) return;
    const preset = item.dataset.preset;
    if (preset === 'clear') {
      userScheduleSelection = {};
      currentSchedulePreset = null;
      localStorage.removeItem('tip_sched_active_preset');
      saveScheduleCreatorState();
      renderScheduleView();
    } else if (preset) {
      applySchedulePreset(preset);
      saveScheduleCreatorState();
      renderScheduleView();
    }
    togglePopup(false);
  });

  // Tapping outside closes the popup but keeps Zen mode intact
  document.addEventListener('click', (e) => {
    if (popup.classList.contains('is-open')) {
      const bannerHasTarget = banner && banner.contains(e.target);
      const headerHasTarget = gridHeader && gridHeader.contains(e.target);
      if (!popup.contains(e.target) && !bannerHasTarget && !headerHasTarget) {
        togglePopup(false);
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('is-open')) {
      e.stopPropagation();
      togglePopup(false);
    }
  });
}

// ==========================================================================
// EVENT LISTENERS & INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScheduleCreatorState();
  initBrandNavPopup();
  initSharedLinkFullscreenModal();
  initZenPresetsPopup();

  const btnA = document.getElementById('btn-preset-choice-a');
  const btnB = document.getElementById('btn-preset-choice-b');
  const btnC = document.getElementById('btn-preset-choice-c');
  const btnMarinell = document.getElementById('btn-preset-marinell');
  const btnJoshuaKarl = document.getElementById('btn-preset-joshua-karl');
  const btnAndrei = document.getElementById('btn-preset-andrei');
  const btnLype = document.getElementById('btn-preset-lype');
  const btnJian = document.getElementById('btn-preset-jian');
  const btnClr = document.getElementById('btn-sched-clear-all');

  if (btnA) btnA.addEventListener('click', () => applySchedulePreset('A'));
  if (btnB) btnB.addEventListener('click', () => applySchedulePreset('B'));
  if (btnC) btnC.addEventListener('click', () => applySchedulePreset('C'));
  if (btnMarinell) btnMarinell.addEventListener('click', () => applySchedulePreset('Marinell'));
  if (btnJoshuaKarl) btnJoshuaKarl.addEventListener('click', () => applySchedulePreset('Joshua & Karl'));
  if (btnAndrei) btnAndrei.addEventListener('click', () => applySchedulePreset('Andrei'));
  if (btnLype) btnLype.addEventListener('click', () => applySchedulePreset('Lype'));
  if (btnJian) btnJian.addEventListener('click', () => applySchedulePreset('Jian'));
  if (btnClr) btnClr.addEventListener('click', () => {
    userScheduleSelection = {};
    currentSchedulePreset = null;
    localStorage.removeItem('tip_sched_active_preset');
    saveScheduleCreatorState();
    renderScheduleView();
  });

  // Remove Subject Confirmation Modal Handlers
  const modalEl = document.getElementById('sched-remove-modal');
  const cancelBtn = document.getElementById('sched-modal-btn-cancel');
  const closeBtn = document.getElementById('sched-modal-close-btn');
  const removeBtn = document.getElementById('sched-modal-btn-remove');

  if (cancelBtn) cancelBtn.addEventListener('click', closeRemoveModal);
  if (closeBtn) closeBtn.addEventListener('click', closeRemoveModal);
  if (removeBtn) removeBtn.addEventListener('click', confirmRemoveSubject);
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (!e.target.closest('.sched-modal-card')) {
        closeRemoveModal();
      }
    });
  }


  // Semester Selector Modal Handlers (Hidden trigger on unboxed stats)
  const semTrigger = document.getElementById('sched-sem-selector-trigger');
  const semModal = document.getElementById('sched-sem-modal');
  const semCloseBtn = document.getElementById('sched-sem-modal-close-btn');

  if (semTrigger) {
    semTrigger.addEventListener('click', openSemesterModal);
    semTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSemesterModal();
      }
    });
  }
  if (semCloseBtn) semCloseBtn.addEventListener('click', closeSemesterModal);
  if (semModal) {
    semModal.addEventListener('click', (e) => {
      if (!e.target.closest('.sched-modal-card')) {
        closeSemesterModal();
      }
    });
  }

  // Timeslot Classes Modal Handlers
  const slotModal = document.getElementById('sched-slot-modal');
  const slotCloseBtn = document.getElementById('sched-slot-modal-close-btn');
  const slotPrevBtn = document.getElementById('sched-slot-prev-btn');
  const slotNextBtn = document.getElementById('sched-slot-next-btn');

  if (slotCloseBtn) slotCloseBtn.addEventListener('click', closeSlotModal);
  if (slotPrevBtn) slotPrevBtn.addEventListener('click', () => navigateSlotTime(-30));
  if (slotNextBtn) slotNextBtn.addEventListener('click', () => navigateSlotTime(30));
  if (slotModal) {
    slotModal.addEventListener('click', (e) => {
      if (!e.target.closest('.sched-modal-card')) {
        closeSlotModal();
      }
    });
  }

  // Make day headers clickable to view classes on that day
  const dayHeaders = document.querySelectorAll('.sched-day-header');
  dayHeaders.forEach((dh, idx) => {
    dh.title = `Click to view classes on ${DAY_FULL_NAMES[idx] || 'this day'}`;
    dh.addEventListener('click', () => {
      if (document.body.classList.contains('sched-focus-autohide')) return;
      openSlotModal(idx, currentSlotTimeMin || 450);
    });
  });

  renderScheduleView();
});

window.addEventListener('resize', () => {
  renderScheduleGrid();
  fitScheduleEventTitles();
});

window.addEventListener('orientationchange', () => {
  setTimeout(() => { renderScheduleGrid(); fitScheduleEventTitles(); }, 100);
  setTimeout(() => { renderScheduleGrid(); fitScheduleEventTitles(); }, 350);
  setTimeout(() => { renderScheduleGrid(); fitScheduleEventTitles(); }, 600);
});

// ==========================================================================
// DISABLE ALL ZOOMING & GESTURE ZOOM (WITHOUT BREAKING TAPS OR SCROLLING)
// ==========================================================================
// ==========================================================================
// PINCH GESTURE ZOOM DETECTION & FOCUS (ZEN) MODE
// ==========================================================================
let isZenForced = false;
let pinchCooldownUntil = 0;
let touchPinchStartDist = 0;
let touchPinchTriggered = false;
let singleTouchStartTime = 0;
let singleTouchStartX = 0;
let singleTouchStartY = 0;
let singleTouchMoved = false;
let singleTouchTarget = null;
let lastTouchEndTime = 0;

// 1. Multi-finger pinch gesture detection (Pinch-out / spread forces Zen mode, Pinch-in exits)
document.addEventListener('touchstart', (e) => {
  if (e.touches && e.touches.length > 1) {
    e.preventDefault();
    if (e.touches.length === 2) {
      touchPinchStartDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchPinchTriggered = false;
    }
  } else if (e.touches && e.touches.length === 1) {
    singleTouchStartTime = Date.now();
    singleTouchStartX = e.touches[0].clientX;
    singleTouchStartY = e.touches[0].clientY;
    singleTouchMoved = false;
    singleTouchTarget = e.target;
  }
}, { passive: false });

document.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 1) {
    e.preventDefault();
    if (e.touches.length === 2 && touchPinchStartDist > 0 && !touchPinchTriggered) {
      const currentDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const delta = currentDist - touchPinchStartDist;
      const ratio = currentDist / touchPinchStartDist;

      if (delta > 25 || ratio > 1.12) {
        // Pinch-out / spread gesture: force Zen mode
        touchPinchTriggered = true;
        enterFocusMode(true);
        pinchCooldownUntil = Date.now() + 650;
      } else if (delta < -25 || ratio < 0.88) {
        // Pinch-in gesture: exit Zen mode
        if (document.body.classList.contains('sched-focus-autohide')) {
          touchPinchTriggered = true;
          exitFocusMode();
          pinchCooldownUntil = Date.now() + 650;
          resetIdleTimer();
        }
      }
    }
  } else if (e.touches && e.touches.length === 1) {
    const dx = Math.abs(e.touches[0].clientX - singleTouchStartX);
    const dy = Math.abs(e.touches[0].clientY - singleTouchStartY);
    if (dx > 8 || dy > 8) {
      singleTouchMoved = true;
    }

    // Lock page-level scrolling:
    // Only permit 1-finger touch scrolling inside designated scrollable containers:
    // subjects list, preset bar, modals, and popups (schedule timetable fits 100% with no scrolling)
    const presetScrollTarget = e.target.closest('.sched-preset-group');
    if (presetScrollTarget) {
      if (presetScrollTarget.scrollWidth <= presetScrollTarget.clientWidth) {
        e.preventDefault();
      }
      return;
    }

    const modalBodyTarget = e.target.closest('.sched-modal-body, .sched-modal-card, #sched-slot-modal, #sched-sem-modal, #sched-remove-modal');
    const scrollTarget = modalBodyTarget
      ? (modalBodyTarget.classList.contains('sched-modal-body') ? modalBodyTarget : modalBodyTarget.querySelector('.sched-modal-body') || modalBodyTarget)
      : e.target.closest(
          '.sched-sidebar-card, .sched-zen-popup-list, .brand-nav-fullscreen-backdrop, .brand-nav-fullscreen-container'
        );

    if (!scrollTarget) {
      e.preventDefault();
    } else {
      const scrollable = scrollTarget.closest('.sched-modal-body, .sched-sidebar-card, .sched-zen-popup-list, .brand-nav-fullscreen-backdrop, .brand-nav-fullscreen-container') || scrollTarget;
      if (scrollable.scrollHeight <= scrollable.clientHeight) {
        e.preventDefault();
      }
    }
  }
}, { passive: false });

document.addEventListener('touchend', (e) => {
  if (touchPinchStartDist > 0 && (!e.touches || e.touches.length < 2)) {
    touchPinchStartDist = 0;
    pinchCooldownUntil = Date.now() + 650;
    setTimeout(() => { touchPinchTriggered = false; }, 200);
    lastTouchEndTime = 0;
    return;
  }

  const now = Date.now();

  // Check horizontal swipe gesture on calendar timetable to cycle presets
  if (singleTouchMoved && !isModalOpen && (now - singleTouchStartTime < 400)) {
    const endTouch = e.changedTouches && e.changedTouches[0];
    if (endTouch) {
      const deltaX = endTouch.clientX - singleTouchStartX;
      const deltaY = endTouch.clientY - singleTouchStartY;
      const isScrollableTarget = singleTouchTarget && singleTouchTarget.closest && (
        singleTouchTarget.closest('#sched-subject-list') ||
        singleTouchTarget.closest('.sched-preset-group') ||
        singleTouchTarget.closest('.sched-modal-card') ||
        singleTouchTarget.closest('.sched-zen-presets-popup')
      );
      if (!isScrollableTarget && Math.abs(deltaX) > 55 && Math.abs(deltaY) < 45) {
        cycleSchedulePreset(deltaX < 0 ? 1 : -1);
        lastTouchEndTime = 0;
        return;
      }
    }
  }

  if (singleTouchMoved) {
    lastTouchEndTime = 0;
    return;
  }

  // If in forced Zen mode, a clean tap on the timetable background restores controls
  if (now >= pinchCooldownUntil && (now - singleTouchStartTime < 300)) {
    if (document.body.classList.contains('sched-focus-autohide')) {
      const zenPopup = document.getElementById('sched-zen-presets-popup');
      const isPopupOpen = zenPopup && zenPopup.classList.contains('is-open');
      const isZenInteractive = singleTouchTarget && (
        singleTouchTarget.closest('#sched-zen-preset-banner') ||
        singleTouchTarget.closest('#sched-zen-presets-popup') ||
        singleTouchTarget.closest('.sched-grid-header') ||
        singleTouchTarget.closest('.sched-event-block') ||
        singleTouchTarget.closest('.sched-grid-slot') ||
        singleTouchTarget.closest('#sched-slot-modal')
      );
      if (isPopupOpen) {
        if (!isZenInteractive) {
          zenPopup.classList.remove('is-open');
          zenPopup.setAttribute('aria-hidden', 'true');
          const banner = document.getElementById('sched-zen-preset-banner');
          if (banner) banner.setAttribute('aria-expanded', 'false');
          lastTouchEndTime = 0;
          return;
        }
      } else if (!isZenInteractive) {
        exitFocusMode();
        resetIdleTimer();
      }
    }
  }

  // If a modal is open, tapping anywhere outside the modal card automatically cancels/closes it
  if (isModalOpen && !singleTouchMoved) {
    const rawTarget = (e.target && e.target.nodeType === 1) ? e.target : (e.target && e.target.parentElement);
    if (rawTarget && !rawTarget.closest('.sched-modal-card')) {
      e.preventDefault();
      closeRemoveModal();
      closeSemesterModal();
      closeSlotModal();
      lastTouchEndTime = 0;
      return;
    }
  }

  // Hard-block iOS / iPadOS Safari double-tap & spam-tap zoom!
  // On rapid consecutive taps (<= 500ms), preventDefault() cancels native
  // double-tap zoom while dispatching .click() directly on interactive controls
  // so spam-tapping pills/buttons remains 100% responsive with zero zooming.
  const isRapidTap = (now - lastTouchEndTime) <= 500;
  lastTouchEndTime = now;

  if (isRapidTap && !e.defaultPrevented && (!e.touches || e.touches.length === 0)) {
    e.preventDefault();
    const rawTarget = (e.target && e.target.nodeType === 1) ? e.target : (e.target && e.target.parentElement);
    const tapTarget = rawTarget && rawTarget.closest
      ? rawTarget.closest('button, a, [role="button"], .sched-pill, .sched-preset-btn, .sched-sem-option')
      : null;
    if (tapTarget && !tapTarget.disabled) {
      tapTarget.click();
    }
  }
}, { passive: false });

document.addEventListener('dblclick', (e) => {
  e.preventDefault();
}, { passive: false });

document.addEventListener('touchcancel', () => {
  touchPinchStartDist = 0;
  pinchCooldownUntil = Date.now() + 650;
  touchPinchTriggered = false;
}, { passive: false });

// 2. iOS Safari Gesture API (gesturestart, gesturechange, gestureend)
let gestureTriggered = false;
document.addEventListener('gesturestart', (e) => {
  e.preventDefault();
  gestureTriggered = false;
}, { passive: false });
document.addEventListener('gesturechange', (e) => {
  e.preventDefault();
  if (gestureTriggered) return;
  if (e.scale > 1.12) {
    gestureTriggered = true;
    enterFocusMode(true);
    pinchCooldownUntil = Date.now() + 650;
  } else if (e.scale < 0.88 && document.body.classList.contains('sched-focus-autohide')) {
    gestureTriggered = true;
    exitFocusMode();
    pinchCooldownUntil = Date.now() + 650;
    resetIdleTimer();
  }
}, { passive: false });
document.addEventListener('gestureend', (e) => {
  e.preventDefault();
  pinchCooldownUntil = Date.now() + 650;
  setTimeout(() => { gestureTriggered = false; }, 200);
}, { passive: false });

// 3. Prevent browser zoom on Ctrl + Wheel and map trackpad pinch to Zen mode
let trackpadAccum = 0;
let trackpadTimer = null;
window.addEventListener('wheel', (e) => {
  if (e.ctrlKey) {
    e.preventDefault();
    trackpadAccum += e.deltaY;
    clearTimeout(trackpadTimer);
    trackpadTimer = setTimeout(() => { trackpadAccum = 0; }, 200);

    if (trackpadAccum < -20) {
      enterFocusMode(true);
      pinchCooldownUntil = Date.now() + 650;
      trackpadAccum = 0;
    } else if (trackpadAccum > 20 && document.body.classList.contains('sched-focus-autohide')) {
      exitFocusMode();
      pinchCooldownUntil = Date.now() + 650;
      resetIdleTimer();
      trackpadAccum = 0;
    }
  }
}, { passive: false });

// 4. Prevent keyboard zoom shortcuts (Ctrl/Cmd + Plus, Minus, Zero) & Modal shortcuts
window.addEventListener('keydown', (e) => {
  if (isModalOpen) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeRemoveModal();
      closeSemesterModal();
      closeSlotModal();
      return;
    }
    if (e.key === 'Enter') {
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.id === 'sched-modal-btn-cancel' || activeEl.id === 'sched-modal-close-btn')) {
        return; // Allow native cancel button trigger
      }
      e.preventDefault();
      e.stopPropagation();
      confirmRemoveSubject();
      return;
    }
  }

  if (e.key === 'Escape' && document.body.classList.contains('sched-focus-autohide')) {
    e.preventDefault();
    exitFocusMode();
    resetIdleTimer();
    return;
  }

  if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
    e.preventDefault();
  }

  // Timeslot navigation when slot modal is open
  if (isSlotModalOpen) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navigateSlotTime(-30);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      navigateSlotTime(30);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSlotDay((currentSlotDay - 1 + 6) % 6);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSlotDay((currentSlotDay + 1) % 6);
      return;
    }
  }

  // Preset cycling via Arrow keys (disregarding Clear All)
  const zenPopup = document.getElementById('sched-zen-presets-popup');
  const isZenPopupOpen = Boolean(zenPopup && zenPopup.classList.contains('is-open'));

  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || (isZenPopupOpen && (e.key === 'ArrowUp' || e.key === 'ArrowDown'))) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const targetTag = e.target && e.target.tagName;
    if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (isModalOpen) return;

    e.preventDefault();
    const isPrev = e.key === 'ArrowLeft' || e.key === 'ArrowUp';
    cycleSchedulePreset(isPrev ? -1 : 1);
    return;
  }
});

// 5. Prevent double-click zoom
window.addEventListener('dblclick', (e) => {
  e.preventDefault();
}, { passive: false });

// ==========================================================================
// AUTO-HIDE RIBBON & SUBJECT SELECTOR AFTER 10 SECONDS (CENTER SCHEDULE)
// ==========================================================================
let idleTimeout = null;
const IDLE_DELAY_MS = 10000; // 10 seconds
let lastClientX = null;
let lastClientY = null;

function enterFocusMode(forced = false) {
  if (isModalOpen) return; // Never hide UI while confirmation prompt is open
  if (forced) {
    isZenForced = true;
    clearTimeout(idleTimeout);
  }
  if (!document.body.classList.contains('sched-focus-autohide')) {
    document.body.classList.add('sched-focus-autohide');
    const isMob = isMobileLayout();
    const gridEl = document.getElementById('sched-calendar-grid');
    if (gridEl) {
      const timeLabels = gridEl.querySelectorAll('.sched-time-label');
      const totalSteps = timeLabels.length || 17;
      gridEl.style.gridTemplateRows = `repeat(${totalSteps}, minmax(0, 1fr))`;
      gridEl.style.height = '100%';
      gridEl.style.minHeight = '';
    }
    requestAnimationFrame(() => {
      fitScheduleEventTitles();
    });
  }
}

function exitFocusMode() {
  isZenForced = false;
  if (document.body.classList.contains('sched-focus-autohide')) {
    document.body.classList.remove('sched-focus-autohide');
    const gridEl = document.getElementById('sched-calendar-grid');
    if (gridEl) {
      const timeLabels = gridEl.querySelectorAll('.sched-time-label');
      const totalSteps = timeLabels.length || 17;
      gridEl.style.gridTemplateRows = `repeat(${totalSteps}, minmax(0, 1fr))`;
      gridEl.style.height = '100%';
      gridEl.style.minHeight = '0';
      gridEl.style.maxHeight = '100%';
    }
    requestAnimationFrame(() => {
      fitScheduleEventTitles();
    });
  }
}

function resetIdleTimer() {
  if (Date.now() < pinchCooldownUntil) return;
  if (isZenForced) return;
  exitFocusMode();
  clearTimeout(idleTimeout);
  if (!isModalOpen) {
    idleTimeout = setTimeout(() => enterFocusMode(false), IDLE_DELAY_MS);
  }
}

// Activity event listeners to reset the 10-second timer
window.addEventListener('mousemove', (e) => {
  if (Date.now() < pinchCooldownUntil) return;
  if (isZenForced) return;
  if (lastClientX !== null && lastClientY !== null) {
    const dx = Math.abs(e.clientX - lastClientX);
    const dy = Math.abs(e.clientY - lastClientY);
    if (dx < 3 && dy < 3) return; // Ignore micro-jitter
  }
  lastClientX = e.clientX;
  lastClientY = e.clientY;
  resetIdleTimer();
}, { passive: true });

['mousedown', 'touchstart', 'touchmove', 'wheel', 'scroll'].forEach(evt => {
  window.addEventListener(evt, (e) => {
    if (Date.now() < pinchCooldownUntil) return;
    if (e.touches && e.touches.length > 1) return;
    if (isZenForced) return;
    resetIdleTimer();
  }, { passive: true });
});

window.addEventListener('keydown', (e) => {
  const ignoredKeys = [
    'Alt',
    'Meta',
    'OS',
    'Shift',
    'Control',
    'Tab',
    'PrintScreen',
    'Snapshot',
    'F11',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown'
  ];
  if (ignoredKeys.includes(e.key) || e.key.toLowerCase() === 's' || e.altKey || e.metaKey) {
    return;
  }
  if (Date.now() < pinchCooldownUntil) return;
  if (isZenForced) return;
  resetIdleTimer();
}, { passive: true });

// Start initial idle countdown
resetIdleTimer();

// ==========================================================================
// HIGH-CRAFT MICRO-INTERACTIONS & TRANSITIONS ENGINE
// ==========================================================================
function hcReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function hcRunDarkModeWipe(originEl, applyChange) {
  if (hcReducedMotion() || typeof document.startViewTransition !== 'function') {
    applyChange();
    return;
  }
  const rect = originEl ? originEl.getBoundingClientRect() : null;
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 28;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight - 28;
  const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  try {
    const transition = document.startViewTransition(() => applyChange());
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  } catch (_) {
    applyChange();
  }
}

function hcSetOdometer(el, nextVal) {
  if (!el) return;
  const str = String(nextVal);
  if (el.dataset.odoVal === str) return;
  const hadPrior = el.dataset.odoVal !== undefined;
  el.dataset.odoVal = str;
  el.setAttribute('aria-label', str);

  if (hcReducedMotion() || !hadPrior || !/\d/.test(str)) {
    el.textContent = str;
    return;
  }

  const chars = [...str];
  const existingWrap = el.querySelector(':scope > .hc-odo');
  const existingNodes = existingWrap ? [...existingWrap.children] : [];
  const canReuse = existingWrap && existingNodes.length === chars.length &&
    chars.every((ch, i) => (/\d/.test(ch)) === existingNodes[i].classList.contains('hc-odo-col'));

  if (canReuse) {
    chars.forEach((ch, i) => {
      if (/\d/.test(ch)) {
        const strip = existingNodes[i].firstElementChild;
        if (strip) strip.style.transform = `translate3d(0, -${Number(ch) * 10}%, 0)`;
      } else {
        existingNodes[i].textContent = ch;
      }
    });
    return;
  }

  const wrap = document.createElement('span');
  wrap.className = 'hc-odo';
  wrap.setAttribute('aria-hidden', 'true');
  const strips = [];
  chars.forEach((ch) => {
    if (/\d/.test(ch)) {
      const col = document.createElement('span');
      col.className = 'hc-odo-col';
      const strip = document.createElement('span');
      strip.className = 'hc-odo-strip';
      strip.innerHTML = '<span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>';
      const d = Number(ch);
      strip.style.transform = `translate3d(0, -${((d + 9) % 10) * 10}%, 0)`;
      col.appendChild(strip);
      wrap.appendChild(col);
      strips.push({ strip, d });
    } else {
      const st = document.createElement('span');
      st.className = 'hc-odo-static';
      st.textContent = ch;
      wrap.appendChild(st);
    }
  });
  el.innerHTML = '';
  el.appendChild(wrap);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      strips.forEach(({ strip, d }) => {
        strip.style.transform = `translate3d(0, -${d * 10}%, 0)`;
      });
    });
  });
}

function hcAnimateTextDecode(el, finalText) {
  if (!el) return;
  if (hcReducedMotion()) {
    el.textContent = finalText;
    return;
  }
  if (el._decodeRaf) cancelAnimationFrame(el._decodeRaf);
  const pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const start = performance.now();
  const duration = 220;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const locked = Math.floor(p * finalText.length);
    let out = '';
    for (let i = 0; i < finalText.length; i++) {
      const ch = finalText[i];
      if (i < locked || ch === ' ' || ch === '&') out += ch;
      else out += pool[Math.floor(Math.random() * pool.length)];
    }
    el.textContent = out;
    if (p < 1) el._decodeRaf = requestAnimationFrame(tick);
    else {
      el.textContent = finalText;
      el._decodeRaf = null;
    }
  };
  el._decodeRaf = requestAnimationFrame(tick);
}

function hcTriggerSquash(el) {
  if (!el || hcReducedMotion()) return;
  el.classList.remove('hc-squash');
  void el.offsetWidth;
  el.classList.add('hc-squash');
  setTimeout(() => el.classList.remove('hc-squash'), 330);
}

function hcTriggerLiquidSlosh(el) {
  if (!el || hcReducedMotion()) return;
  el.classList.remove('hc-liquid-slosh');
  void el.offsetWidth;
  el.classList.add('hc-liquid-slosh');
  setTimeout(() => el.classList.remove('hc-liquid-slosh'), 640);
}

function hcConfettiBurst(anchorEl) {
  if (hcReducedMotion()) return;
  const r = anchorEl && anchorEl.getBoundingClientRect ? anchorEl.getBoundingClientRect() : null;
  const cx = (r && r.width) ? (r.left + r.width / 2) : (window.innerWidth / 2);
  const cy = (r && r.height) ? (r.top + r.height / 2) : (window.innerHeight * 0.45);
  const colors = ['#10b981', '#34d399', '#f97316', '#fbbf24', '#38bdf8', '#a78bfa'];
  for (let i = 0; i < 14; i++) {
    const piece = document.createElement('span');
    piece.className = 'hc-confetti-piece';
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.0;
    const speed = 38 + Math.random() * 58;
    piece.style.left = `${cx}px`;
    piece.style.top = `${cy}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--cx', `${(Math.cos(angle) * speed).toFixed(1)}px`);
    piece.style.setProperty('--cy', `${(Math.sin(angle) * speed + 24 + Math.random() * 20).toFixed(1)}px`);
    piece.style.setProperty('--cr', `${((Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 260)).toFixed(0)}deg`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 820);
  }
}

var _hcToastStack = null;
function hcLayoutToastStack(stack) {
  const items = [...stack.querySelectorAll('.hc-toast-item:not(.is-leaving)')];
  const total = items.length;
  items.forEach((el, idx) => {
    const depth = total - 1 - idx;
    el.style.setProperty('--toast-scale', Math.max(0.84, 1 - depth * 0.055));
    el.style.setProperty('--toast-y', `${-(depth * 10)}px`);
    el.style.setProperty('--toast-hover-y', `${-(depth * 50)}px`);
    el.style.setProperty('--toast-opacity', depth > 2 ? 0 : Math.max(0.45, 1 - depth * 0.22));
    el.style.zIndex = String(100 + idx);
  });
}

let _hcActiveUndo = null;
function showScheduleUndoToast(message, snapshotJson) {
  if (!snapshotJson) return;
  hcShowToast(message, 'info', {
    duration: 5000,
    undo: () => {
      try {
        userScheduleSelection = JSON.parse(snapshotJson);
        saveScheduleCreatorState();
        renderScheduleView();
        hcShowToast('Schedule restored', 'success');
      } catch (err) {
        console.error('Schedule undo failed:', err);
      }
    }
  });
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable)) return;
    if (typeof _hcActiveUndo === 'function') {
      e.preventDefault();
      const fn = _hcActiveUndo;
      _hcActiveUndo = null;
      fn();
    }
  }
});

function hcShowToast(message, type = 'info', options = {}) {
  if (!_hcToastStack) {
    _hcToastStack = document.createElement('div');
    _hcToastStack.className = 'hc-toast-stack';
    _hcToastStack.setAttribute('aria-live', 'polite');
    document.body.appendChild(_hcToastStack);
  }
  const item = document.createElement('div');
  item.className = `hc-toast-item is-${type}`;
  const iconHtml = type === 'success'
    ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polyline class="hc-check-path" points="20 6 9 17 4 12"/></svg>`
    : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  item.innerHTML = `${iconHtml}<span>${message}</span>`;
  _hcToastStack.appendChild(item);

  let undoHandler = typeof options.undo === 'function' ? options.undo : null;
  const dismiss = () => {
    if (item.classList.contains('is-leaving')) return;
    if (undoHandler && _hcActiveUndo === undoHandler) {
      _hcActiveUndo = null;
    }
    item.classList.add('is-leaving');
    item.classList.remove('is-visible');
    hcLayoutToastStack(_hcToastStack);
    setTimeout(() => item.remove(), 260);
  };

  if (undoHandler) {
    _hcActiveUndo = undoHandler;
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'toast-undo-btn';
    undoBtn.textContent = 'Undo';
    undoBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const fn = undoHandler;
      undoHandler = null;
      if (_hcActiveUndo === fn) _hcActiveUndo = null;
      dismiss();
      fn();
    });
    item.appendChild(undoBtn);
  }

  item.addEventListener('click', dismiss);

  const active = [..._hcToastStack.querySelectorAll('.hc-toast-item:not(.is-leaving)')];
  if (active.length > 3) active[0].click();
  hcLayoutToastStack(_hcToastStack);
  requestAnimationFrame(() => item.classList.add('is-visible'));
  const duration = typeof options.duration === 'number' ? options.duration : (undoHandler ? 5000 : 2200);
  setTimeout(dismiss, duration);
}

(function initSchedulerHighCraft() {
  const setup = () => {

    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer && !hcReducedMotion()) {
      document.querySelectorAll('#brand-nav-trigger, #theme-toggle').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = btn.getBoundingClientRect();
          const dx = Math.max(-3.5, Math.min(3.5, ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 3));
          const dy = Math.max(-3, Math.min(3, ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 2.5));
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.sched-preset-btn');
      if (btn) hcTriggerSquash(btn);
    });

    // Suppress Android/iOS/iPadOS long-press contextmenu & selection on buttons/dock/modals
    const isEditable = (el) => !!(el && el.closest && el.closest('input, textarea, [contenteditable="true"], [contenteditable=""]'));
    document.addEventListener('contextmenu', (e) => {
      if (!isEditable(e.target) && e.target && e.target.closest && e.target.closest('button, #theme-toggle, .theme-toggle-btn, .brand-nav-btn, .sched-preset-btn, .sched-sec-pill, .sched-modal-overlay, .sched-modal-card')) {
        e.preventDefault();
      }
    });
    document.addEventListener('selectstart', (e) => {
      if (!isEditable(e.target)) e.preventDefault();
    });

    // #02 Ripple (delegated)
    if (!hcReducedMotion()) {
      document.addEventListener('pointerdown', (e) => {
        const target = e.target && e.target.closest ? e.target.closest('.sched-preset-btn, .sched-sec-pill, .sched-modal-btn, .sched-grid-empty-btn, .sched-empty-term-btn') : null;
        if (!target || target.classList.contains('is-disabled-action')) return;
        const r = target.getBoundingClientRect();
        if (!r.width || !r.height) return;
        target.classList.add('hc-btn-ripple-host');
        const size = Math.max(r.width, r.height);
        const wave = document.createElement('span');
        wave.className = 'hc-btn-ripple-wave';
        wave.style.width = `${size}px`;
        wave.style.height = `${size}px`;
        wave.style.left = `${e.clientX - r.left - size / 2}px`;
        wave.style.top = `${e.clientY - r.top - size / 2}px`;
        target.appendChild(wave);
        setTimeout(() => wave.remove(), 520);
      });
    }

    // #11 Spotlight (--mx / --my) & #05 3D Tilt on fine-pointer desktop
    if (finePointer && !hcReducedMotion()) {
      document.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const spot = e.target && e.target.closest ? e.target.closest('.sched-preset-btn, .sched-sec-pill') : null;
        if (spot) {
          const r = spot.getBoundingClientRect();
          spot.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
          spot.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
          spot.classList.add('is-spotlight');
        }
        const tiltBtn = e.target && e.target.closest ? e.target.closest('.brand-nav-popup .brand-nav-btn') : null;
        if (tiltBtn) {
          const r = tiltBtn.getBoundingClientRect();
          const px = (e.clientX - r.left) / (r.width || 1) - 0.5;
          const py = (e.clientY - r.top) / (r.height || 1) - 0.5;
          const rx = Math.max(-6, Math.min(6, -py * 12));
          const ry = Math.max(-6, Math.min(6, px * 12));
          tiltBtn.style.transform = `perspective(420px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) translateY(-2px) scale(1.06)`;
        }
      });
      document.addEventListener('pointerout', (e) => {
        const spot = e.target && e.target.closest ? e.target.closest('.sched-preset-btn, .sched-sec-pill') : null;
        if (spot && (!e.relatedTarget || !spot.contains(e.relatedTarget))) {
          spot.classList.remove('is-spotlight');
        }
        const tiltBtn = e.target && e.target.closest ? e.target.closest('.brand-nav-popup .brand-nav-btn') : null;
        if (tiltBtn && (!e.relatedTarget || !tiltBtn.contains(e.relatedTarget))) {
          tiltBtn.style.transform = '';
        }
      });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
