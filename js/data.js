// Semua identitas, tagihan, dan status berikut adalah data simulasi.
const billData = {
  pln: {
    "123456789012": {
      name: "Rina Puspita",
      address: "Jl. Melati No. 14, Bandung",
      period: "November 2026",
      amount: 245000,
      penalty: 0,
      dueDate: "2026-12-25",
      status: "unpaid"
    },
    "234567890123": {
      name: "Budi Santoso",
      address: "Jl. Kenanga No. 8, Yogyakarta",
      period: "November 2026",
      amount: 387500,
      penalty: 5000,
      dueDate: "2026-12-20",
      status: "unpaid"
    },
    "345678901234": {
      name: "Dewi Anggraini",
      address: "Perumahan Griya Asri Blok C2, Semarang",
      period: "November 2026",
      amount: 176250,
      penalty: 0,
      dueDate: "2026-12-28",
      status: "unpaid"
    },
    "456789012345": {
      name: "Agus Pratama",
      address: "Jl. Pahlawan No. 37, Surabaya",
      period: "November 2026",
      amount: 512000,
      penalty: 12500,
      dueDate: "2026-12-18",
      status: "unpaid"
    },
    "567890123456": {
      name: "Siti Rahmawati",
      address: "Jl. Cendana No. 21, Makassar",
      period: "November 2026",
      amount: 298750,
      penalty: 0,
      dueDate: "2026-12-27",
      status: "paid"
    }
  },
  pdam: {
    "7201003456": {
      name: "Andi Wijaya",
      address: "Jl. Mawar No. 6, Bandung",
      period: "November 2026",
      amount: 86500,
      penalty: 0,
      dueDate: "2026-12-24",
      status: "unpaid"
    },
    "7202007891": {
      name: "Nadia Putri",
      address: "Jl. Diponegoro No. 19, Surakarta",
      period: "November 2026",
      amount: 124000,
      penalty: 3500,
      dueDate: "2026-12-19",
      status: "unpaid"
    },
    "7203012468": {
      name: "Fajar Hidayat",
      address: "Perumahan Taman Sari Blok A5, Malang",
      period: "November 2026",
      amount: 97300,
      penalty: 0,
      dueDate: "2026-12-26",
      status: "paid"
    }
  },
  internet: {
    "880012345678": {
      name: "Maya Lestari",
      address: "Jl. Anggrek No. 11, Jakarta Selatan",
      provider: "NusaFiber",
      period: "Desember 2026",
      amount: 325000,
      penalty: 0,
      dueDate: "2026-12-30",
      status: "unpaid"
    },
    "880023456789": {
      name: "Rizky Maulana",
      address: "Jl. Ahmad Yani No. 45, Medan",
      provider: "LintasNet",
      period: "Desember 2026",
      amount: 279000,
      penalty: 10000,
      dueDate: "2026-12-17",
      status: "unpaid"
    },
    "880034567890": {
      name: "Laras Wulandari",
      address: "Perumahan Bukit Indah Blok D8, Denpasar",
      provider: "CepatOnline",
      period: "Desember 2026",
      amount: 415000,
      penalty: 0,
      dueDate: "2026-12-29",
      status: "paid"
    }
  },
  spp: {
    "202310000001": [
      { id: "SPP-310001-01", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 1250000, status: "paid", dueDate: "2026-09-10" },
      { id: "SPP-310001-02", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 1250000, status: "paid", dueDate: "2026-10-10" },
      { id: "SPP-310001-03", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 1250000, status: "unpaid", dueDate: "2026-11-10" },
      { id: "SPP-310001-04", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 1250000, status: "unpaid", dueDate: "2026-12-10" },
      { id: "SPP-310001-05", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-5", amount: 1250000, status: "unpaid", dueDate: "2027-01-10" },
      { id: "SPP-310001-06", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-6", amount: 1250000, status: "unpaid", dueDate: "2027-02-10" },
      { id: "SPP-310001-07", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-7", amount: 1250000, status: "unpaid", dueDate: "2027-03-10" },
      { id: "SPP-310001-08", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-8", amount: 1250000, status: "unpaid", dueDate: "2027-04-10" }
    ],
    "202310000002": [
      { id: "SPP-310002-01", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-1", amount: 1100000, status: "paid", dueDate: "2026-02-10" },
      { id: "SPP-310002-02", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-2", amount: 1100000, status: "paid", dueDate: "2026-03-10" },
      { id: "SPP-310002-03", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-3", amount: 1100000, status: "paid", dueDate: "2026-04-10" },
      { id: "SPP-310002-04", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-4", amount: 1100000, status: "paid", dueDate: "2026-05-10" },
      { id: "SPP-310002-05", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-5", amount: 1100000, status: "unpaid", dueDate: "2026-06-10" },
      { id: "SPP-310002-06", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-6", amount: 1100000, status: "unpaid", dueDate: "2026-07-10" },
      { id: "SPP-310002-07", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-7", amount: 1100000, status: "unpaid", dueDate: "2026-08-10" },
      { id: "SPP-310002-08", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-8", amount: 1100000, status: "unpaid", dueDate: "2026-09-10" }
    ],
    "202310000003": [
      { id: "SPP-310003-01", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 1375000, status: "paid", dueDate: "2026-09-10" },
      { id: "SPP-310003-02", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 1375000, status: "paid", dueDate: "2026-10-10" },
      { id: "SPP-310003-03", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 1375000, status: "paid", dueDate: "2026-11-10" },
      { id: "SPP-310003-04", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 1375000, status: "unpaid", dueDate: "2026-12-10" },
      { id: "SPP-310003-05", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-5", amount: 1375000, status: "unpaid", dueDate: "2027-01-10" },
      { id: "SPP-310003-06", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-6", amount: 1375000, status: "unpaid", dueDate: "2027-02-10" },
      { id: "SPP-310003-07", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-7", amount: 1375000, status: "unpaid", dueDate: "2027-03-10" },
      { id: "SPP-310003-08", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-8", amount: 1375000, status: "unpaid", dueDate: "2027-04-10" }
    ],
    "202310000004": [
      { id: "SPP-310004-01", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 1325000, status: "paid", dueDate: "2026-09-10" },
      { id: "SPP-310004-02", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 1325000, status: "paid", dueDate: "2026-10-10" },
      { id: "SPP-310004-03", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 1325000, status: "paid", dueDate: "2026-11-10" },
      { id: "SPP-310004-04", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 1325000, status: "paid", dueDate: "2026-12-10" },
      { id: "SPP-310004-05", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-5", amount: 1325000, status: "paid", dueDate: "2027-01-10" },
      { id: "SPP-310004-06", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-6", amount: 1325000, status: "paid", dueDate: "2027-02-10" },
      { id: "SPP-310004-07", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-7", amount: 1325000, status: "paid", dueDate: "2027-03-10" },
      { id: "SPP-310004-08", desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-8", amount: 1325000, status: "paid", dueDate: "2027-04-10" }
    ]
  }
};

const kodeTagihan = {
  "202520000123456": { nim: "202310000001", jenis: "tagihan UTS", semester: "20252", jumlah: 750000, status: "Belum Lunas" },
  "202520000123457": { nim: "202310000001", jenis: "tagihan UAS", semester: "20252", jumlah: 850000, status: "Lunas" },
  "202520000123458": { nim: "202310000002", jenis: "tagihan SPP", semester: "20252", jumlah: 2500000, status: "Belum Lunas" },
  "202520000123459": { nim: "202310000003", jenis: "tagihan praktikum", semester: "20252", jumlah: 475000, status: "Belum Lunas" },
  "202520000123460": { nim: "202310000004", jenis: "tagihan UTS", semester: "20261", jumlah: 800000, status: "Lunas" }
};

const seminar = {
  SEM2026A01: {
    name: "Dimas Prakoso",
    eventName: "Seminar Teknologi Finansial 2026",
    date: "2026-12-18",
    location: "Auditorium Cendekia, Bandung",
    amount: 175000,
    dueDate: "2026-12-20",
    status: "unpaid"
  },
  "WEB-2026-017": {
    name: "Alya Maharani",
    eventName: "Workshop UI/UX untuk Pemula",
    date: "2026-12-20",
    location: "Gedung Kreativa, Jakarta",
    amount: 225000,
    dueDate: "2026-12-19",
    status: "unpaid"
  },
  EVT7K2M9: {
    name: "Reza Firmansyah",
    eventName: "Festival Inovasi Kampus",
    date: "2026-12-22",
    location: "Pusat Konvensi Nusantara, Yogyakarta",
    amount: 125000,
    dueDate: "2026-12-21",
    status: "unpaid"
  }
};

const phoneProviders = {
  "0811": "Telkomsel",
  "0812": "Telkomsel",
  "0813": "Telkomsel",
  "0821": "Telkomsel",
  "0822": "Telkomsel",
  "0823": "Telkomsel",
  "0851": "Telkomsel",
  "0852": "Telkomsel",
  "0853": "Telkomsel",
  "0814": "Indosat",
  "0815": "Indosat",
  "0816": "Indosat",
  "0855": "Indosat",
  "0856": "Indosat",
  "0857": "Indosat",
  "0858": "Indosat",
  "0817": "XL Axiata",
  "0818": "XL Axiata",
  "0819": "XL Axiata",
  "0859": "XL Axiata",
  "0877": "XL Axiata",
  "0878": "XL Axiata",
  "0879": "XL Axiata",
  "0895": "Tri",
  "0896": "Tri",
  "0897": "Tri",
  "0898": "Tri",
  "0899": "Tri",
  "0881": "Smartfren",
  "0882": "Smartfren",
  "0883": "Smartfren",
  "0884": "Smartfren",
  "0885": "Smartfren",
  "0886": "Smartfren",
  "0887": "Smartfren",
  "0888": "Smartfren",
  "0889": "Smartfren",
  "0831": "Axis",
  "0832": "Axis",
  "0838": "Axis"
};

const phoneProviderCatalog = [
  { id: "Telkomsel", name: "Telkomsel", mark: "ts", className: "telkomsel" },
  { id: "XL Axiata", name: "XL Axiata", mark: "XL", className: "xl" },
  { id: "Indosat", name: "Indosat Ooredoo", mark: "im3", className: "indosat" },
  { id: "Tri", name: "Tri", mark: "3", className: "tri" },
  { id: "Smartfren", name: "Smartfren", mark: "sf", className: "smartfren" },
  { id: "Axis", name: "Axis", mark: "axis", className: "axis" }
];

const phoneDataPlans = {
  Telkomsel: [
    { id: "tsel-5gb-7d", name: "Internet Sakti", quota: "5 GB", validity: "7 hari", price: 30000 },
    { id: "tsel-10gb-30d", name: "Internet OMG!", quota: "10 GB", validity: "30 hari", price: 65000 },
    { id: "tsel-20gb-30d", name: "Internet Sakti", quota: "20 GB", validity: "30 hari", price: 105000 }
  ],
  "XL Axiata": [
    { id: "xl-5gb-7d", name: "Xtra Combo Flex", quota: "5 GB", validity: "7 hari", price: 28000 },
    { id: "xl-10gb-30d", name: "Xtra Combo", quota: "10 GB", validity: "30 hari", price: 60000 },
    { id: "xl-25gb-30d", name: "Xtra Combo Plus", quota: "25 GB", validity: "30 hari", price: 105000 }
  ],
  Indosat: [
    { id: "im3-5gb-7d", name: "Freedom Internet", quota: "5 GB", validity: "7 hari", price: 25000 },
    { id: "im3-15gb-30d", name: "Freedom Internet", quota: "15 GB", validity: "30 hari", price: 55000 },
    { id: "im3-30gb-30d", name: "Freedom Internet", quota: "30 GB", validity: "30 hari", price: 100000 }
  ],
  Tri: [
    { id: "tri-6gb-7d", name: "Happy", quota: "6 GB", validity: "7 hari", price: 25000 },
    { id: "tri-15gb-30d", name: "Happy", quota: "15 GB", validity: "30 hari", price: 50000 },
    { id: "tri-30gb-30d", name: "Happy", quota: "30 GB", validity: "30 hari", price: 95000 }
  ],
  Smartfren: [
    { id: "smartfren-6gb-7d", name: "Kuota Nonstop", quota: "6 GB", validity: "7 hari", price: 20000 },
    { id: "smartfren-18gb-30d", name: "Kuota Nonstop", quota: "18 GB", validity: "30 hari", price: 55000 },
    { id: "smartfren-30gb-30d", name: "Kuota Nonstop", quota: "30 GB", validity: "30 hari", price: 85000 }
  ],
  Axis: [
    { id: "axis-5gb-7d", name: "BRONET", quota: "5 GB", validity: "7 hari", price: 20000 },
    { id: "axis-15gb-30d", name: "BRONET", quota: "15 GB", validity: "30 hari", price: 45000 },
    { id: "axis-25gb-30d", name: "BRONET", quota: "25 GB", validity: "30 hari", price: 75000 }
  ]
};