(function () {
  const views = Array.from(document.querySelectorAll(".view-section"));
  const navigationLinks = Array.from(document.querySelectorAll("[data-view]"));
  const sidebar = document.querySelector("#app-sidebar");
  const menuToggle = document.querySelector(".menu-toggle");
  const sidebarBackdrop = document.querySelector(".sidebar-backdrop");
  const themeToggle = document.querySelector("#theme-toggle");
  const currentPage = document.querySelector("#current-page");
  const todayLabel = document.querySelector("#today-label");
  const dashboardDate = document.querySelector("#dashboard-date");
  const billForm = document.querySelector("#bill-check-form");
  const billIdentifier = document.querySelector("#bill-identifier");
  const identifierError = document.querySelector("#identifier-error");
  const identifierCount = document.querySelector("#identifier-count");
  const checkBillButton = document.querySelector("#check-bill-button");
  const billResultCard = document.querySelector("#bill-result-card");
  const paymentMethodCard = document.querySelector("#payment-method-card");
  const paymentInstructions = document.querySelector("#payment-instructions");
  const paymentFeedback = document.querySelector("#payment-feedback");
  const summaryPaymentError = document.querySelector("#summary-payment-error");
  const payBillButton = document.querySelector("#pay-bill-button");
  const toastMessage = document.querySelector("#toast-message");
  const toastText = document.querySelector("#toast-text");
  const receiptModal = document.querySelector("#payment-success-modal");
  const balanceTopupModal = document.querySelector("#balance-topup-modal");
  const balanceTopupForm = document.querySelector("#balance-topup-form");
  const balanceTopupAmount = document.querySelector("#balance-topup-amount");
  const balanceTopupAmountError = document.querySelector("#balance-topup-amount-error");
  const balanceTopupSubmitButton = document.querySelector("#submit-balance-topup");
  const billLoadingState = document.querySelector("#bill-loading-state");
  const sppLoadingState = document.querySelector("#spp-loading-state");
  const billLayout = document.querySelector(".bill-payment-layout");
  const billSummaryCard = document.querySelector("#bill-summary-card");
  const sharedPaymentControls = document.querySelector("#shared-payment-controls");
  const billPaymentControlsSlot = document.querySelector("#bill-payment-controls-slot");
  const sppPaymentControlsSlot = document.querySelector("#spp-payment-controls-slot");
  const sppSummarySlot = document.querySelector("#spp-summary-slot");
  const sppSearchForm = document.querySelector("#spp-search-form");
  const sppNimInput = document.querySelector("#spp-nim");
  const sppSearchButton = document.querySelector("#spp-search-button");
  const sppInstallmentsCard = document.querySelector("#spp-installments-card");
  const sppRows = document.querySelector("#spp-installment-rows");
  const sppSelectAllButton = document.querySelector("#spp-select-all");
  const sppCodeForm = document.querySelector("#spp-code-form");
  const sppBillCodeInput = document.querySelector("#spp-bill-code");
  const topupForm = document.querySelector("#topup-form");
  const topupPhoneInput = document.querySelector("#topup-phone");
  const topupPhoneError = document.querySelector("#topup-phone-error");
  const topupProviderGrid = document.querySelector("#topup-provider-grid");
  const topupProviderStatus = document.querySelector("#topup-provider-status");
  const topupProductError = document.querySelector("#topup-product-error");
  const topupCustomAmount = document.querySelector("#topup-custom-amount");
  const topupCustomError = document.querySelector("#topup-custom-error");
  const topupDenominationGrid = document.querySelector("#topup-denomination-grid");
  const topupPlanGrid = document.querySelector("#topup-plan-grid");
  const topupPlanEmpty = document.querySelector("#topup-plan-empty");
  const topupPreviewButton = document.querySelector("#topup-preview-button");
  const topupPaymentControlsSlot = document.querySelector("#topup-payment-controls-slot");
  const topupSummarySlot = document.querySelector("#topup-summary-slot");
  const historyTableBody = document.querySelector("#history-table-body");
  const historyTableWrap = document.querySelector("#history-table-wrap");
  const historySearch = document.querySelector("#history-search");
  const historyCategoryFilter = document.querySelector("#history-category-filter");
  const historyDateFrom = document.querySelector("#history-date-from");
  const historyDateTo = document.querySelector("#history-date-to");
  const historyStatusFilter = document.querySelector("#history-status-filter");
  const clearHistoryButton = document.querySelector("#clear-history-button");
  const clearHistoryModal = document.querySelector("#clear-history-modal");
  const dashboardChartCanvas = document.querySelector("#dashboard-spending-chart");
  const historyCategoryCanvas = document.querySelector("#history-category-chart");
  const historyDailyCanvas = document.querySelector("#history-daily-chart");
  const initialBalance = 2450000;
  const storageKey = "mahapayAppState";
  const themeStorageKey = "mahapayTheme";
  const categoryLabels = {
    pln: "Listrik PLN",
    pdam: "Air PDAM",
    internet: "Internet",
    seminar: "Seminar / Event"
  };
  const paymentLabels = {
    va: "Virtual Account",
    qris: "QRIS",
    cash: "Bayar di Kasir"
  };
  const historyCategoryInfo = {
    pln: { label: "PLN", icon: "⚡", className: "pln", color: "--chart-sand" },
    pdam: { label: "PDAM", icon: "◉", className: "water", color: "--chart-primary" },
    internet: { label: "Internet", icon: "⌁", className: "internet", color: "--chart-ink" },
    seminar: { label: "Seminar", icon: "✦", className: "seminar", color: "--chart-terracotta" },
    spp: { label: "SPP", icon: "◆", className: "spp", color: "--chart-terracotta" },
    pulsa: { label: "Pulsa", icon: "▯", className: "phone", color: "--chart-primary" },
    data: { label: "Paket Data", icon: "▯", className: "phone", color: "--chart-ink" },
    topup: { label: "Top Up Saldo", icon: "＋", className: "topup", color: "--chart-primary" }
  };
  const date = new Date();
  let appState = loadAppState();
  let currentBill = null;
  let selectedMethod = "";
  let identifierTouched = false;
  let toastTimeout = 0;
  let qrisTimer = 0;
  let qrisReady = false;
  let generatedCodes = { va: "", cash: "" };
  let currentPaymentContext = "bill";
  let currentSppNim = "";
  let selectedSppInstallments = [];
  let currentSppPayment = null;
  let currentTopup = null;
  let currentDetectedProvider = "";
  let selectedTopupMode = "pulsa";
  let selectedTopupDenomination = 0;
  let selectedDataPlan = null;
  let topupPhoneTouched = false;
  let sppNimTouched = false;
  let sppBillCodeTouched = false;
  let paymentProcessing = false;
  let balanceTopupAttempted = false;
  let balanceTopupProcessing = false;
  let currentTheme = "light";
  let dashboardSpendingChart = null;
  let historyCategoryChart = null;
  let historyDailyChart = null;

  const dateFormatter = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  todayLabel.textContent = dateFormatter.format(date);
  todayLabel.dateTime = date.toISOString().slice(0, 10);
  dashboardDate.textContent = dateFormatter.format(date).toLocaleUpperCase("id-ID");

  function loadAppState() {
    try {
      const savedState = window.localStorage.getItem(storageKey);

      if (savedState === null) {
        return { balance: initialBalance, transactions: [], paidSppInstallments: [] };
      }

      const parsedState = JSON.parse(savedState);
      if (
        !parsedState ||
        typeof parsedState !== "object" ||
        !Number.isFinite(parsedState.balance) ||
        parsedState.balance < 0 ||
        !Array.isArray(parsedState.transactions) ||
        !parsedState.transactions.every(function (transaction) {
          return transaction &&
            typeof transaction.category === "string" &&
            typeof transaction.billId === "string";
        })
      ) {
        throw new Error("Struktur data lokal tidak sesuai.");
      }

      if (parsedState.paidSppInstallments === undefined) {
        parsedState.paidSppInstallments = parsedState.transactions.reduce(function (paidIds, transaction) {
          if (transaction.category === "spp" && Array.isArray(transaction.installmentIds)) {
            return paidIds.concat(transaction.installmentIds);
          }
          return paidIds;
        }, []);
      }

      if (
        !Array.isArray(parsedState.paidSppInstallments) ||
        !parsedState.paidSppInstallments.every(function (installmentId) {
          return typeof installmentId === "string";
        })
      ) {
        throw new Error("Status cicilan lokal tidak sesuai.");
      }

      return parsedState;
    } catch (error) {
      console.error("Mahapay gagal membaca data transaksi lokal.", error);
      return null;
    }
  }

  function showToast(message, tone) {
    window.clearTimeout(toastTimeout);
    const toastTone = ["success", "error", "info"].includes(tone) ? tone : "info";
    const activeDialog = document.querySelector("dialog[open]");
    if (activeDialog) {
      activeDialog.appendChild(toastMessage);
      toastMessage.classList.add("is-modal-toast");
    } else {
      document.body.appendChild(toastMessage);
      toastMessage.classList.remove("is-modal-toast");
    }
    toastText.textContent = message;
    toastMessage.dataset.tone = toastTone;
    toastMessage.setAttribute("role", toastTone === "error" ? "alert" : "status");
    toastMessage.setAttribute("aria-live", toastTone === "error" ? "assertive" : "polite");
    toastMessage.hidden = false;
    toastTimeout = window.setTimeout(function () {
      toastMessage.hidden = true;
    }, 4200);
  }

  function restoreToastPosition() {
    if (toastMessage.parentElement !== document.body) {
      document.body.appendChild(toastMessage);
    }
    toastMessage.classList.remove("is-modal-toast");
  }

  function trapDialogFocus(event) {
    if (event.key !== "Tab") {
      return;
    }

    const dialog = event.currentTarget;
    const focusableElements = Array.from(dialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (element) {
      return element.getClientRects().length > 0;
    });

    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    const activeElement = document.activeElement;
    if (!focusableElements.includes(activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function setButtonLoading(button, isLoading, label) {
    button.disabled = isLoading;
    button.classList.toggle("is-loading", isLoading);
    if (isLoading) {
      button.setAttribute("aria-busy", "true");
    } else {
      button.removeAttribute("aria-busy");
    }
    button.querySelector(".button-label").textContent = label;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.dataset.theme = theme;
    const nextThemeLabel = theme === "dark" ? "terang" : "gelap";
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggle.setAttribute("aria-label", "Aktifkan mode " + nextThemeLabel);
    themeToggle.title = "Aktifkan mode " + nextThemeLabel;
    document.querySelector('meta[name="theme-color"]').content =
      getThemeColor("--color-page");
  }

  function initializeTheme() {
    let savedTheme = "light";
    try {
      savedTheme = window.localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
    } catch (error) {
      console.error("Mahapay gagal membaca preferensi tema.", error);
      showToast("Preferensi tema tidak dapat dibaca. Mode terang digunakan.", "error");
    }
    applyTheme(savedTheme);
  }

  function toggleTheme() {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    if (!document.querySelector("#view-riwayat").hidden) {
      renderHistory();
    } else if (!document.querySelector("#view-beranda").hidden) {
      renderDashboardAnalytics();
    }
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
      showToast("Mode " + (nextTheme === "dark" ? "gelap" : "terang") + " diaktifkan.", "info");
    } catch (error) {
      console.error("Mahapay gagal menyimpan preferensi tema.", error);
      showToast("Tema berubah, tetapi preferensinya tidak dapat disimpan.", "error");
    }
  }

  initializeTheme();
  updateSidebarAccessibility();

  function updateBalanceDisplay() {
    const formattedBalance = appState
      ? MahapayUtils.formatRupiah(appState.balance)
      : "Tidak tersedia";
    document.querySelector("#dashboard-balance").textContent = formattedBalance;
    document.querySelector("#available-balance").textContent = formattedBalance;
  }

  function getTransactionDate(transaction) {
    if (typeof transaction.paidAt !== "string") {
      return null;
    }
    const transactionDate = new Date(transaction.paidAt);
    return Number.isNaN(transactionDate.getTime()) ? null : transactionDate;
  }

  function getLocalDateKey(value) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function getTransactionAmount(transaction) {
    if (Number.isFinite(transaction.total)) {
      return Math.max(0, transaction.total);
    }
    const amount = Number.isFinite(transaction.amount) ? transaction.amount : 0;
    const penalty = Number.isFinite(transaction.penalty) ? transaction.penalty : 0;
    return Math.max(0, amount + penalty);
  }

  function getChartTextColor() {
    return getThemeColor("--color-muted-text");
  }

  function getThemeColor(property) {
    return getComputedStyle(document.documentElement).getPropertyValue(property).trim();
  }

  function getThemeRgb(property) {
    const color = getThemeColor(property);
    const match = color.match(/^#([0-9a-f]{6})$/i);
    if (!match) {
      throw new Error("Token warna " + property + " bukan nilai hex enam digit.");
    }
    return [0, 2, 4].map(function (index) {
      return parseInt(match[1].slice(index, index + 2), 16);
    });
  }

  function getTransactionCategory(transaction) {
    if (transaction.category === "pulsa") {
      return transaction.productType === "data" ? "data" : "pulsa";
    }
    return transaction.category;
  }

  function getCategoryInfo(transaction) {
    const key = getTransactionCategory(transaction);
    return historyCategoryInfo[key] || {
      label: String(transaction.category || "Lainnya"),
      icon: "•",
      className: "other",
      color: "--chart-primary"
    };
  }

  function isSuccessfulTransaction(transaction) {
    if (!transaction.status) {
      return true;
    }
    return ["berhasil", "success", "sukses", "completed", "paid", "lunas"]
      .includes(String(transaction.status).trim().toLowerCase());
  }

  function isIncomeTransaction(transaction) {
    return transaction.direction === "income" || transaction.category === "topup";
  }

  function getTransactionStatusLabel(transaction) {
    if (isSuccessfulTransaction(transaction)) {
      return "Berhasil";
    }
    const status = String(transaction.status || "").trim();
    return status || "Gagal";
  }

  function updateChart(chartInstance, canvas, config, errorElement) {
    if (typeof window.Chart !== "function") {
      canvas.hidden = true;
      errorElement.textContent = "Grafik tidak tersedia karena pustaka Chart.js belum termuat.";
      errorElement.hidden = false;
      return chartInstance;
    }

    canvas.hidden = false;
    errorElement.hidden = true;
    try {
      if (chartInstance) {
        chartInstance.data = config.data;
        chartInstance.options = config.options;
        chartInstance.update();
        return chartInstance;
      }
      return new window.Chart(canvas, config);
    } catch (error) {
      console.error("Mahapay gagal memperbarui grafik transaksi.", error);
      canvas.hidden = true;
      errorElement.textContent = "Grafik tidak dapat ditampilkan.";
      errorElement.hidden = false;
      return chartInstance;
    }
  }

  function renderDashboardRecentTransactions(transactions) {
    const list = document.querySelector("#dashboard-recent-transactions");
    const emptyState = document.querySelector("#dashboard-recent-empty");
    const recent = transactions.slice().sort(function (left, right) {
      return (getTransactionDate(right) || 0) - (getTransactionDate(left) || 0);
    }).slice(0, 3);
    const fragment = document.createDocumentFragment();

    recent.forEach(function (transaction) {
      const category = getCategoryInfo(transaction);
      const row = document.createElement("article");
      row.className = "transaction-row";

      const icon = document.createElement("span");
      icon.className = "transaction-icon transaction-" + category.className;
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = category.icon;

      const info = document.createElement("span");
      info.className = "transaction-info";
      const description = document.createElement("strong");
      description.textContent = transaction.productName || transaction.service || category.label;
      const date = document.createElement("small");
      const transactionDate = getTransactionDate(transaction);
      date.textContent = transactionDate
        ? MahapayUtils.formatDateTime(transactionDate.toISOString())
        : "Tanggal tidak tersedia";
      info.append(description, date);

      const amount = document.createElement("span");
      const isIncome = isIncomeTransaction(transaction);
      amount.className = "transaction-amount" + (isIncome ? " is-income" : "");
      amount.textContent = (isIncome ? "+ " : "− ") + MahapayUtils.formatRupiah(getTransactionAmount(transaction));
      const status = document.createElement("span");
      status.className = "status-pill " + (isSuccessfulTransaction(transaction) ? "status-success" : "status-failed");
      status.textContent = getTransactionStatusLabel(transaction);

      row.append(icon, info, amount, status);
      fragment.appendChild(row);
    });

    list.replaceChildren(fragment);
    emptyState.hidden = recent.length > 0;
  }

  function renderDashboardAnalytics() {
    const transactions = appState ? appState.transactions : [];
    const expenses = transactions.filter(function (transaction) {
      return isSuccessfulTransaction(transaction) && !isIncomeTransaction(transaction);
    });
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6);
    const labels = [];
    const dayKeys = [];
    const totalsByDay = new Map();

    for (let offset = 0; offset < 7; offset += 1) {
      const day = new Date(firstDay.getFullYear(), firstDay.getMonth(), firstDay.getDate() + offset);
      const key = getLocalDateKey(day);
      labels.push(new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short" }).format(day));
      dayKeys.push(key);
      totalsByDay.set(key, 0);
    }

    let mobileTotal = 0;
    let billsTotal = 0;
    expenses.forEach(function (transaction) {
      const amount = getTransactionAmount(transaction);
      const category = getTransactionCategory(transaction);
      const transactionDate = getTransactionDate(transaction);
      if (transactionDate) {
        const key = getLocalDateKey(transactionDate);
        if (totalsByDay.has(key)) {
          totalsByDay.set(key, totalsByDay.get(key) + amount);
          if (category === "pulsa" || category === "data") {
            mobileTotal += amount;
          } else {
            billsTotal += amount;
          }
        }
      }
    });

    const dailyValues = dayKeys.map(function (key) { return totalsByDay.get(key); });
    const lastSevenDayTotal = dailyValues.reduce(function (total, amount) { return total + amount; }, 0);
    document.querySelector("#dashboard-spending-total").textContent =
      MahapayUtils.formatRupiah(lastSevenDayTotal);
    document.querySelector("#dashboard-mobile-spending").textContent = MahapayUtils.formatRupiah(mobileTotal);
    document.querySelector("#dashboard-bills-spending").textContent = MahapayUtils.formatRupiah(billsTotal);
    document.querySelector("#dashboard-chart-empty").hidden =
      dailyValues.some(function (amount) { return amount > 0; });

    dashboardSpendingChart = updateChart(dashboardSpendingChart, dashboardChartCanvas, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          data: dailyValues,
          borderColor: getThemeColor("--chart-primary"),
          backgroundColor: "rgba(" + getThemeColor("--rgb-primary") + ", .12)",
          fill: true,
          tension: .38,
          pointRadius: 2,
          pointHoverRadius: 4,
          pointBackgroundColor: getThemeColor("--chart-ink"),
          borderWidth: 2
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (context) { return MahapayUtils.formatRupiah(context.parsed.y); }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: getChartTextColor(), maxRotation: 0 } },
          y: {
            beginAtZero: true,
            grid: { color: "rgba(" + getThemeColor("--rgb-muted") + ", .16)" },
            border: { display: false },
            ticks: {
              color: getChartTextColor(),
              maxTicksLimit: 4,
              callback: function (value) {
                return new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(value);
              }
            }
          }
        }
      }
    }, document.querySelector("#dashboard-chart-error"));

    renderDashboardRecentTransactions(transactions);
  }

  function createHistoryRow(entry) {
    const transaction = entry.transaction;
    const category = getCategoryInfo(transaction);
    const row = document.createElement("tr");
    const transactionDate = getTransactionDate(transaction);
    const cells = [];

    const dateCell = document.createElement("td");
    dateCell.textContent = transactionDate
      ? MahapayUtils.formatDateTime(transactionDate.toISOString())
      : "Tidak tersedia";
    cells.push(dateCell);

    const referenceCell = document.createElement("td");
    referenceCell.className = "history-reference-cell";
    referenceCell.textContent = transaction.reference || "—";
    cells.push(referenceCell);

    const categoryCell = document.createElement("td");
    const categoryBadge = document.createElement("span");
    categoryBadge.className = "history-category-badge history-category-" + category.className;
    categoryBadge.textContent = category.label;
    categoryCell.appendChild(categoryBadge);
    cells.push(categoryCell);

    const descriptionCell = document.createElement("td");
    const description = document.createElement("span");
    description.className = "history-description";
    description.textContent = transaction.productName || transaction.service || category.label;
    const identifier = document.createElement("small");
    identifier.textContent = transaction.category === "topup"
      ? "Sumber dana: " + (transaction.fundingSource || transaction.paymentMethod || "Tidak tersedia")
      : transaction.category === "spp"
        ? "NIM " + transaction.billId
        : transaction.billId || "Nomor tidak tersedia";
    descriptionCell.append(description, identifier);
    cells.push(descriptionCell);

    const methodCell = document.createElement("td");
    methodCell.textContent = transaction.paymentMethod || "—";
    cells.push(methodCell);

    const amountCell = document.createElement("td");
    const isIncome = isIncomeTransaction(transaction);
    amountCell.className = "history-amount-cell" + (isIncome ? " is-income" : "");
    amountCell.textContent = (isIncome ? "+ " : "− ") + MahapayUtils.formatRupiah(getTransactionAmount(transaction));
    cells.push(amountCell);

    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.className = "history-status-pill " +
      (isSuccessfulTransaction(transaction) ? "is-success" : "is-failed");
    statusBadge.textContent = getTransactionStatusLabel(transaction);
    statusCell.appendChild(statusBadge);
    cells.push(statusCell);

    const actionCell = document.createElement("td");
    const receiptButton = document.createElement("button");
    receiptButton.className = "history-receipt-button";
    receiptButton.type = "button";
    receiptButton.dataset.index = String(entry.index);
    receiptButton.textContent = "Lihat Struk";
    actionCell.appendChild(receiptButton);
    cells.push(actionCell);

    row.append.apply(row, cells);
    return row;
  }

  function updateHistoryCharts(transactions) {
    const successful = transactions.filter(function (transaction) {
      return isSuccessfulTransaction(transaction) && !isIncomeTransaction(transaction);
    });
    const categoryTotals = new Map();
    successful.forEach(function (transaction) {
      const key = getTransactionCategory(transaction);
      categoryTotals.set(key, (categoryTotals.get(key) || 0) + getTransactionAmount(transaction));
    });

    const categories = Array.from(categoryTotals.entries()).filter(function (entry) {
      return entry[1] > 0;
    });
    document.querySelector("#history-category-empty").hidden = categories.length > 0;
    historyCategoryChart = updateChart(historyCategoryChart, historyCategoryCanvas, {
      type: "doughnut",
      data: {
        labels: categories.map(function (entry) {
          return (historyCategoryInfo[entry[0]] || { label: entry[0] }).label;
        }),
        datasets: [{
          data: categories.map(function (entry) { return entry[1]; }),
          backgroundColor: categories.map(function (entry) {
            const info = historyCategoryInfo[entry[0]] || { color: "--chart-primary" };
            return getThemeColor(info.color);
          }),
          borderColor: getThemeColor("--color-surface"),
          borderWidth: 3,
          hoverOffset: 5
        }]
      },
      options: {
        maintainAspectRatio: false,
        cutout: "66%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { color: getChartTextColor(), boxWidth: 9, boxHeight: 9, padding: 14, font: { size: 10 } }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return context.label + ": " + MahapayUtils.formatRupiah(context.parsed);
              }
            }
          }
        }
      }
    }, document.querySelector("#history-category-error"));

    const dailyTotals = new Map();
    successful.forEach(function (transaction) {
      const transactionDate = getTransactionDate(transaction);
      if (!transactionDate) {
        return;
      }
      const key = getLocalDateKey(transactionDate);
      dailyTotals.set(key, (dailyTotals.get(key) || 0) + getTransactionAmount(transaction));
    });
    const dailyEntries = Array.from(dailyTotals.entries()).sort(function (left, right) {
      return left[0].localeCompare(right[0]);
    }).slice(-14);
    const dailyLabels = dailyEntries.map(function (entry) {
      const dateParts = entry[0].split("-").map(Number);
      return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" })
        .format(new Date(dateParts[0], dateParts[1] - 1, dateParts[2]));
    });
    document.querySelector("#history-daily-empty").hidden = dailyEntries.length > 0;
    historyDailyChart = updateChart(historyDailyChart, historyDailyCanvas, {
      type: "bar",
      data: {
        labels: dailyLabels,
        datasets: [{
          data: dailyEntries.map(function (entry) { return entry[1]; }),
          backgroundColor: "rgba(" + getThemeColor("--rgb-primary") + ", .75)",
          borderRadius: 5,
          maxBarThickness: 30
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (context) { return MahapayUtils.formatRupiah(context.parsed.y); }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: getChartTextColor(), maxRotation: 0 } },
          y: {
            beginAtZero: true,
            grid: { color: "rgba(" + getThemeColor("--rgb-muted") + ", .16)" },
            border: { display: false },
            ticks: {
              color: getChartTextColor(),
              maxTicksLimit: 5,
              callback: function (value) {
                return new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(value);
              }
            }
          }
        }
      }
    }, document.querySelector("#history-daily-error"));
  }

  function renderHistory() {
    const transactions = appState ? appState.transactions : [];
    const dateFrom = historyDateFrom.value;
    const dateTo = historyDateTo.value;
    const invalidRange = Boolean(dateFrom && dateTo && dateFrom > dateTo);
    const selectedCategory = historyCategoryFilter.value;
    const selectedStatus = historyStatusFilter.value;
    const query = historySearch.value.trim().toLocaleLowerCase("id-ID");
    const entries = transactions.map(function (transaction, index) {
      return { transaction: transaction, index: index };
    });
    const filteredEntries = invalidRange ? [] : entries.filter(function (entry) {
      const transaction = entry.transaction;
      const transactionDate = getTransactionDate(transaction);
      const dateKey = transactionDate ? getLocalDateKey(transactionDate) : "";

      if (selectedCategory !== "all" && getTransactionCategory(transaction) !== selectedCategory) {
        return false;
      }
      if (dateFrom && (!dateKey || dateKey < dateFrom)) {
        return false;
      }
      if (dateTo && (!dateKey || dateKey > dateTo)) {
        return false;
      }
      if (selectedStatus === "success" && !isSuccessfulTransaction(transaction)) {
        return false;
      }
      if (selectedStatus === "failed" && isSuccessfulTransaction(transaction)) {
        return false;
      }
      if (query) {
        const category = getCategoryInfo(transaction);
        const searchFields = [
          transaction.reference,
          transaction.billId,
          transaction.service,
          transaction.productName,
          transaction.customerName,
          transaction.paymentMethod,
          transaction.fundingSource,
          transaction.status,
          category.label
        ];
        const matches = searchFields.some(function (value) {
          return String(value || "").toLocaleLowerCase("id-ID").includes(query);
        });
        if (!matches) {
          return false;
        }
      }
      return true;
    }).sort(function (left, right) {
      return (getTransactionDate(right.transaction) || 0) -
        (getTransactionDate(left.transaction) || 0);
    });

    const totalExpenses = filteredEntries.reduce(function (total, entry) {
      return total + (isSuccessfulTransaction(entry.transaction) && !isIncomeTransaction(entry.transaction)
        ? getTransactionAmount(entry.transaction)
        : 0);
    }, 0);
    document.querySelector("#history-total-count").textContent =
      new Intl.NumberFormat("id-ID").format(filteredEntries.length);
    document.querySelector("#history-total-expenses").textContent =
      MahapayUtils.formatRupiah(totalExpenses);
    document.querySelector("#history-results-count").textContent = filteredEntries.length + " transaksi";
    document.querySelector("#history-filter-error").textContent = invalidRange
      ? "Tanggal awal tidak boleh melewati tanggal akhir."
      : "";
    document.querySelector("#history-filter-error").hidden = !invalidRange;
    document.querySelector("#history-empty-state").hidden = transactions.length > 0;
    document.querySelector("#history-no-results").hidden =
      transactions.length === 0 || filteredEntries.length > 0;
    historyTableWrap.hidden = transactions.length === 0 || filteredEntries.length === 0;
    clearHistoryButton.disabled = transactions.length === 0;

    const rows = document.createDocumentFragment();
    filteredEntries.forEach(function (entry) {
      rows.appendChild(createHistoryRow(entry));
    });
    historyTableBody.replaceChildren(rows);
    updateHistoryCharts(filteredEntries.map(function (entry) { return entry.transaction; }));
  }

  function clearTransactionHistory() {
    if (!appState) {
      showToast("Data lokal tidak tersedia. Riwayat tidak dapat dihapus.", "error");
      return;
    }

    const nextState = Object.assign({}, appState, { transactions: [] });
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextState));
    } catch (error) {
      console.error("Mahapay gagal menghapus riwayat transaksi.", error);
      showToast("Riwayat tidak dapat dihapus. Periksa ruang penyimpanan browser.", "error");
      return;
    }

    appState = nextState;
    clearHistoryModal.close();
    renderHistory();
    renderDashboardAnalytics();
    showToast("Riwayat transaksi berhasil dihapus.", "success");
  }

  function downloadReceiptPdf() {
    if (!window.jspdf || typeof window.jspdf.jsPDF !== "function") {
      const error = new Error("Pustaka jsPDF belum termuat.");
      console.error("Mahapay tidak dapat membuat PDF struk.", error);
      showToast("Unduh PDF tidak tersedia karena pustaka PDF belum termuat.", "error");
      return;
    }

    try {
      const jsPDF = window.jspdf.jsPDF;
      const pdf = new jsPDF({ unit: "mm", format: "a4" });
      const receiptLines = [
        ["ID transaksi", document.querySelector("#receipt-reference").textContent],
        ["Layanan", document.querySelector("#receipt-service").textContent],
        [document.querySelector("#receipt-customer-code").previousElementSibling.textContent,
          document.querySelector("#receipt-customer-code").textContent],
        [document.querySelector("#receipt-customer-name").previousElementSibling.textContent,
          document.querySelector("#receipt-customer-name").textContent],
        ["Metode pembayaran", document.querySelector("#receipt-method").textContent],
        ["Waktu pembayaran", document.querySelector("#receipt-date").textContent],
        ["Status", document.querySelector("#receipt-status").textContent]
      ];

      pdf.setProperties({ title: "Struk Mahapay " + receiptLines[0][1], subject: "Bukti transaksi Mahapay" });
      pdf.setTextColor(...getThemeRgb("--color-pdf-primary"));
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(22);
      pdf.text("MAHAPAY", 20, 24);
      pdf.setFontSize(12);
      pdf.setTextColor(...getThemeRgb("--color-pdf-ink"));
      pdf.text("STRUK TRANSAKSI", 20, 34);
      pdf.setDrawColor(...getThemeRgb("--color-pdf-border"));
      pdf.line(20, 40, 190, 40);

      let y = 52;
      pdf.setFontSize(10);
      receiptLines.forEach(function (line) {
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(...getThemeRgb("--color-pdf-muted"));
        pdf.text(line[0], 20, y);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(...getThemeRgb("--color-pdf-ink"));
        const valueLines = pdf.splitTextToSize(String(line[1] || "—"), 105);
        pdf.text(valueLines, 82, y);
        y += Math.max(9, valueLines.length * 5 + 3);
      });

      y += 3;
      pdf.setDrawColor(...getThemeRgb("--color-pdf-border"));
      pdf.line(20, y, 190, y);
      y += 12;
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...getThemeRgb("--color-pdf-ink"));
      pdf.text(document.querySelector("#receipt-total-label").textContent.toLocaleUpperCase("id-ID"), 20, y);
      pdf.setTextColor(...getThemeRgb("--color-pdf-primary"));
      pdf.setFontSize(16);
      pdf.text(document.querySelector("#receipt-total").textContent, 190, y, { align: "right" });

      const reference = document.querySelector("#receipt-reference").textContent
        .replace(/[^a-z0-9-]/gi, "");
      pdf.save("Mahapay-" + (reference || "Struk") + ".pdf");
      showToast("Struk berhasil disiapkan sebagai PDF.", "success");
    } catch (error) {
      console.error("Mahapay gagal membuat PDF struk.", error);
      showToast("PDF struk gagal dibuat. Silakan coba kembali.", "error");
    }
  }

  updateBalanceDisplay();

  if (!appState) {
    showToast("Data lokal tidak dapat dibaca. Pembayaran dinonaktifkan agar saldo tetap aman.", "error");
  }

  function closeMobileMenu() {
    sidebar.classList.remove("is-open");
    sidebarBackdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    updateSidebarAccessibility();
  }

  function updateSidebarAccessibility() {
    const isClosedOnMobile = window.matchMedia("(max-width: 760px)").matches &&
      !sidebar.classList.contains("is-open");
    sidebar.inert = isClosedOnMobile;
    sidebar.setAttribute("aria-hidden", String(isClosedOnMobile));
  }

  function movePaymentPanels(viewName) {
    const activeView = document.querySelector(".view-section:not([hidden])");
    const nextViewId = "view-" + viewName;

    if (activeView && activeView.id !== nextViewId) {
      if (activeView.id === "view-tagihan") {
        clearBillDetails();
      } else if (activeView.id === "view-spp") {
        clearSppSelection();
      } else if (activeView.id === "view-pulsa") {
        clearTopupPreview();
      }
    }

    const isSppView = viewName === "spp";
    const isTopupView = viewName === "pulsa";
    const paymentControlsSlot = isSppView
      ? sppPaymentControlsSlot
      : isTopupView
        ? topupPaymentControlsSlot
        : billPaymentControlsSlot;
    const summarySlot = isSppView
      ? sppSummarySlot
      : isTopupView
        ? topupSummarySlot
        : billLayout;
    paymentControlsSlot.appendChild(sharedPaymentControls);
    summarySlot.appendChild(billSummaryCard);
    currentPaymentContext = isSppView ? "spp" : isTopupView ? "pulsa" : "bill";
    document.querySelector("#bill-summary-heading").textContent = isTopupView
      ? "Preview isi ulang"
      : "Ringkasan pembayaran";
    document.querySelector(".summary-card-top p").textContent = isTopupView
      ? "Periksa nomor tujuan dan harga produk."
      : isSppView
        ? "Rincian cicilan semester yang dipilih."
        : "Detail tagihanmu";
    document.querySelector("#payment-method-card .step-number").textContent =
      isSppView || isTopupView ? "04" : "03";
    document.querySelector(".instruction-heading .step-number").textContent =
      isSppView || isTopupView ? "05" : "04";
    if (isTopupView) {
      payBillButton.disabled = false;
      payBillButton.querySelector(".button-label").textContent = "Bayar Sekarang";
    }

    if (activeView && activeView.id !== nextViewId) {
      if (isSppView) {
        updateSppSummary();
      } else if (isTopupView) {
        document.querySelector("#summary-empty p").textContent =
          "Preview isi ulang muncul setelah nomor HP dan produk dipilih.";
        document.querySelector("#summary-details").hidden = true;
        document.querySelector("#spp-summary-details").hidden = true;
        document.querySelector("#topup-summary-details").hidden = true;
        document.querySelector("#summary-empty").hidden = false;
      } else {
        document.querySelector("#summary-empty p").textContent =
          "Ringkasan tagihan akan muncul setelah kamu mengecek nomor pelanggan.";
        document.querySelector("#summary-details").hidden = true;
        document.querySelector("#spp-summary-details").hidden = true;
        document.querySelector("#topup-summary-details").hidden = true;
        document.querySelector("#summary-empty").hidden = false;
      }
    }
  }

  function navigateTo(viewName, updateHistory) {
    const targetView = document.querySelector("#view-" + viewName);

    if (!targetView) {
      return;
    }

    movePaymentPanels(viewName);
    views.forEach(function (view) {
      view.hidden = view !== targetView;
    });

    if (viewName === "riwayat") {
      renderHistory();
    } else if (viewName === "beranda") {
      renderDashboardAnalytics();
    }

    navigationLinks.forEach(function (link) {
      const isActive = link.dataset.view === viewName && link.classList.contains("nav-link");
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const pageTitle = targetView.dataset.pageTitle;
    currentPage.textContent = pageTitle;
    document.title = pageTitle + " | Mahapay";

    if (updateHistory) {
      window.history.pushState({ view: viewName }, "", "#" + viewName);
    }

    closeMobileMenu();
    targetView.querySelector("h1, h2").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getSelectedCategory() {
    const selectedCategory = document.querySelector('input[name="billCategory"]:checked');
    return selectedCategory ? selectedCategory.value : "pln";
  }

  function setIdentifierError(message) {
    identifierError.textContent = message;
    identifierError.hidden = !message;
    billIdentifier.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateIdentifier() {
    const value = billIdentifier.value.trim();
    const category = getSelectedCategory();
    const isSeminar = category === "seminar";
    let message = "";

    if (!value) {
      message = "Masukkan nomor pelanggan untuk melanjutkan.";
    } else if (isSeminar && !/^[a-z0-9-]+$/i.test(value)) {
      message = "Kode seminar hanya boleh berisi huruf, angka, dan tanda strip (-).";
    } else if (!isSeminar && !/^\d+$/.test(value)) {
      message = "Nomor pelanggan hanya boleh berisi angka.";
    } else if (value.length < 8 || value.length > 12) {
      message = isSeminar
        ? "Kode seminar harus terdiri dari 8–12 karakter tanpa spasi."
        : "Nomor pelanggan harus terdiri dari 8–12 digit.";
    }

    identifierCount.textContent = value.length + "/" + billIdentifier.maxLength;
    setIdentifierError(identifierTouched ? message : "");
    return message;
  }

  function updateCategoryInput() {
    const category = getSelectedCategory();
    const isSeminar = category === "seminar";
    billIdentifier.inputMode = isSeminar ? "text" : "numeric";
    billIdentifier.maxLength = 12;
    billIdentifier.placeholder = isSeminar ? "Contoh: SEM2026A01 atau WEB-2026-017" : "Contoh: 123456789012";
    document.querySelector("#bill-input-label").textContent = isSeminar
      ? "Masukkan kode seminar / event"
      : "Masukkan nomor pelanggan";
    document.querySelector("#bill-input-hint").textContent = isSeminar
      ? "Gunakan 8–12 huruf/angka; tanda strip (-) diperbolehkan."
      : "Gunakan nomor pelanggan 8–12 digit";
    document.querySelector(".field-label[for='bill-identifier']").textContent = isSeminar
      ? "Kode seminar / event"
      : "Nomor pelanggan";
    document.querySelector("#identifier-hint").textContent = isSeminar
      ? "Kode tiket tidak membedakan huruf besar/kecil."
      : "Pastikan nomor sudah benar sebelum melanjutkan.";
    identifierTouched = false;
    billIdentifier.value = "";
    identifierCount.textContent = "0/12";
    setIdentifierError("");
    clearBillDetails();
  }

  function resetPaymentSelection() {
    window.clearInterval(qrisTimer);
    qrisTimer = 0;
    selectedMethod = "";
    qrisReady = false;
    generatedCodes = { va: "", cash: "" };
    document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
      radio.checked = false;
      radio.disabled = false;
    });
    paymentInstructions.hidden = true;
    paymentFeedback.hidden = true;
    summaryPaymentError.hidden = true;
    paymentFeedback.textContent = "";
    summaryPaymentError.textContent = "";
    document.querySelector("#qris-code").replaceChildren();
    payBillButton.disabled = false;
    payBillButton.classList.remove("is-loading");
    payBillButton.querySelector(".button-label").textContent = "Bayar Sekarang";
  }

  function clearBillDetails() {
    currentBill = null;
    billResultCard.hidden = true;
    paymentMethodCard.hidden = true;
    sharedPaymentControls.hidden = true;
    document.querySelector("#summary-empty").hidden = false;
    document.querySelector("#summary-empty p").textContent = "Ringkasan tagihan akan muncul setelah kamu mengecek nomor pelanggan.";
    document.querySelector("#summary-details").hidden = true;
    document.querySelector("#spp-summary-details").hidden = true;
    document.querySelector("#topup-summary-details").hidden = true;
    resetPaymentSelection();
    setIdentifierError("");
  }

  function isPaidStatus(status) {
    const normalizedStatus = String(status).trim().toLowerCase();
    return normalizedStatus === "paid" || normalizedStatus === "lunas";
  }

  function getBill(category, identifier) {
    const normalizedIdentifier = category === "seminar" ? identifier.toUpperCase() : identifier;
    const records = category === "seminar" ? seminar : billData[category];
    const record = records && records[normalizedIdentifier];

    if (!record) {
      return null;
    }

    return {
      category: category,
      identifier: normalizedIdentifier,
      name: record.name,
      address: category === "seminar" ? record.location : record.address,
      period: category === "seminar" ? MahapayUtils.formatDate(record.date) : record.period,
      amount: record.amount,
      penalty: record.penalty || 0,
      dueDate: record.dueDate,
      status: record.status,
      event: category === "seminar" ? record.eventName : "",
      provider: record.provider || ""
    };
  }

  function wasPaidPreviously(bill) {
    return Boolean(appState && appState.transactions.some(function (transaction) {
      return transaction.category === bill.category && transaction.billId === bill.identifier;
    }));
  }

  function formatCustomerCode(category, identifier) {
    return category === "seminar" ? "Kode peserta: " + identifier : "No. pelanggan: " + identifier;
  }

  function renderBill(bill) {
    currentBill = bill;
    currentSppPayment = null;
    currentBill.total = bill.amount + bill.penalty;
    resetPaymentSelection();
    sharedPaymentControls.hidden = false;
    document.querySelector("#summary-empty").hidden = true;
    document.querySelector("#spp-summary-details").hidden = true;
    document.querySelector("#topup-summary-details").hidden = true;
    document.querySelector("#summary-details").hidden = false;

    const period = bill.event ? bill.event + " · " + bill.period : bill.period;
    const serviceName = bill.provider
      ? categoryLabels[bill.category] + " · " + bill.provider
      : categoryLabels[bill.category];

    document.querySelector("#bill-customer-name").textContent = bill.name;
    document.querySelector("#bill-customer-code").textContent = formatCustomerCode(bill.category, bill.identifier);
    document.querySelector("#bill-customer-initials").textContent = bill.name
      .split(/\s+/)
      .slice(0, 2)
      .map(function (part) { return part.charAt(0); })
      .join("")
      .toUpperCase();
    document.querySelector("#bill-period").textContent = period;
    document.querySelector("#bill-address").textContent = bill.address;
    document.querySelector("#bill-due-date").textContent = MahapayUtils.formatDate(bill.dueDate);
    document.querySelector("#summary-service-name").textContent = serviceName;
    document.querySelector("#summary-service-icon").textContent = {
      pln: "⚡",
      pdam: "◉",
      internet: "⌁",
      seminar: "✦"
    }[bill.category];
    document.querySelector("#summary-bill-code").textContent = bill.identifier;
    document.querySelector("#summary-customer").textContent = bill.name;
    document.querySelector("#summary-subtotal").textContent = MahapayUtils.formatRupiah(bill.amount);
    document.querySelector("#summary-penalty").textContent = MahapayUtils.formatRupiah(bill.penalty);
    document.querySelector("#summary-period").textContent = period;
    document.querySelector("#summary-total").textContent = MahapayUtils.formatRupiah(currentBill.total);

    billResultCard.hidden = false;
    paymentMethodCard.hidden = false;
    document.querySelector("#bill-result-card .bill-status-pill").textContent = "Belum lunas";
    document.querySelector("#bill-result-card .bill-status-pill").classList.remove("status-success");
  }

  function getProviderDetails(providerId) {
    return phoneProviderCatalog.find(function (provider) {
      return provider.id === providerId;
    }) || null;
  }

  function renderTopupProviderCards() {
    const fragment = document.createDocumentFragment();

    phoneProviderCatalog.forEach(function (provider) {
      const card = document.createElement("div");
      card.className = "topup-provider-card";
      card.dataset.provider = provider.id;
      card.setAttribute("role", "listitem");

      const mark = document.createElement("span");
      mark.className = "provider-mark provider-mark-" + provider.className;
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = provider.mark;

      const copy = document.createElement("span");
      copy.className = "provider-card-copy";
      const name = document.createElement("strong");
      name.textContent = provider.name;
      const status = document.createElement("small");
      status.textContent = "Deteksi otomatis";
      copy.append(name, status);

      const check = document.createElement("span");
      check.className = "provider-card-check";
      check.setAttribute("aria-hidden", "true");
      check.textContent = "✓";
      card.append(mark, copy, check);
      fragment.appendChild(card);
    });

    topupProviderGrid.replaceChildren(fragment);
  }

  function renderTopupDenominations() {
    const fragment = document.createDocumentFragment();
    [10000, 25000, 50000, 100000, 200000].forEach(function (amount) {
      const button = document.createElement("button");
      button.className = "topup-denomination";
      button.type = "button";
      button.dataset.amount = String(amount);
      button.setAttribute("aria-pressed", "false");
      button.textContent = MahapayUtils.formatRupiah(amount);
      fragment.appendChild(button);
    });
    topupDenominationGrid.replaceChildren(fragment);
  }

  function setTopupPhoneError(message) {
    topupPhoneError.textContent = message;
    topupPhoneError.hidden = !message;
    topupPhoneInput.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateTopupPhone() {
    const value = topupPhoneInput.value.trim();
    let message = "";

    if (!value) {
      message = "Masukkan nomor HP tujuan.";
    } else if (!/^\d+$/.test(value)) {
      message = "Nomor HP hanya boleh berisi angka.";
    } else if (!value.startsWith("08")) {
      message = "Nomor HP harus diawali 08.";
    } else if (value.length < 10 || value.length > 13) {
      message = "Nomor HP harus terdiri dari 10–13 digit.";
    } else if (!phoneProviders[value.slice(0, 4)]) {
      message = "Prefix nomor tidak dikenal. Periksa kembali nomor HP tujuan.";
    }

    document.querySelector("#topup-phone-count").textContent =
      value.length + "/" + topupPhoneInput.maxLength;
    setTopupPhoneError(topupPhoneTouched ? message : "");
    return message;
  }

  function renderTopupDataPlans(providerId) {
    const plans = phoneDataPlans[providerId] || [];
    const fragment = document.createDocumentFragment();

    plans.forEach(function (plan) {
      const button = document.createElement("button");
      button.className = "topup-plan-option";
      button.type = "button";
      button.dataset.planId = plan.id;
      button.setAttribute("aria-pressed", String(Boolean(selectedDataPlan && selectedDataPlan.id === plan.id)));

      const title = document.createElement("span");
      title.className = "topup-plan-name";
      title.textContent = plan.name;
      const quota = document.createElement("strong");
      quota.className = "topup-plan-quota";
      quota.textContent = plan.quota;
      const validity = document.createElement("span");
      validity.className = "topup-plan-validity";
      validity.textContent = "Masa aktif " + plan.validity;
      const price = document.createElement("span");
      price.className = "topup-plan-price";
      price.textContent = MahapayUtils.formatRupiah(plan.price);
      button.append(title, quota, validity, price);
      fragment.appendChild(button);
    });

    topupPlanGrid.replaceChildren(fragment);
    topupPlanGrid.hidden = plans.length === 0;
    topupPlanEmpty.hidden = plans.length > 0;
    topupPlanEmpty.textContent = providerId
      ? "Paket data untuk provider ini belum tersedia."
      : "Masukkan nomor HP yang valid untuk melihat paket data.";
  }

  function updateTopupProvider() {
    const value = topupPhoneInput.value.trim();
    const providerId = value.length >= 4 ? phoneProviders[value.slice(0, 4)] || "" : "";

    if (providerId !== currentDetectedProvider) {
      currentDetectedProvider = providerId;
      selectedDataPlan = null;
      if (selectedTopupMode === "data") {
        renderTopupDataPlans(providerId);
      }
      if (currentTopup) {
        clearTopupPreview();
      }
    }

    topupProviderGrid.querySelectorAll(".topup-provider-card").forEach(function (card) {
      const isActive = card.dataset.provider === providerId && providerId !== "";
      card.classList.toggle("is-active", isActive);
      if (isActive) {
        card.setAttribute("aria-current", "true");
      } else {
        card.removeAttribute("aria-current");
      }
      card.querySelector(".provider-card-check").hidden = !isActive;
      card.querySelector("small").textContent = isActive ? "Terdeteksi otomatis" : "Deteksi otomatis";
    });

    const provider = getProviderDetails(providerId);
    topupProviderStatus.textContent = provider
      ? "Provider terdeteksi otomatis: " + provider.name
      : value.length >= 4
        ? "Prefix nomor belum dikenali. Periksa kembali nomor tujuan."
        : "Masukkan nomor untuk mendeteksi provider.";
  }

  function validateCustomTopupAmount() {
    const value = topupCustomAmount.value.trim();
    let message = "";

    if (value) {
      const amount = topupCustomAmount.valueAsNumber;
      if (!Number.isSafeInteger(amount)) {
        message = "Masukkan nominal dalam angka yang valid.";
      } else if (amount < 5000) {
        message = "Nominal custom minimal Rp5.000.";
      } else if (amount % 1000 !== 0) {
        message = "Nominal custom harus kelipatan Rp1.000.";
      }
    }

    topupCustomError.textContent = message;
    topupCustomError.hidden = !message;
    topupCustomAmount.setAttribute("aria-invalid", message ? "true" : "false");
    return message;
  }

  function getSelectedTopupProduct() {
    if (selectedTopupMode === "pulsa") {
      if (topupCustomAmount.value.trim()) {
        if (validateCustomTopupAmount()) {
          return null;
        }
        const amount = topupCustomAmount.valueAsNumber;
        return {
          type: "pulsa",
          amount: amount,
          name: "Pulsa " + MahapayUtils.formatRupiah(amount)
        };
      }

      if (selectedTopupDenomination) {
        return {
          type: "pulsa",
          amount: selectedTopupDenomination,
          name: "Pulsa " + MahapayUtils.formatRupiah(selectedTopupDenomination)
        };
      }
      return null;
    }

    if (!selectedDataPlan || selectedDataPlan.provider !== currentDetectedProvider) {
      return null;
    }

    return {
      type: "data",
      amount: selectedDataPlan.price,
      name: selectedDataPlan.name + " · " + selectedDataPlan.quota + " · " + selectedDataPlan.validity
    };
  }

  function clearTopupPreview() {
    currentTopup = null;
    sharedPaymentControls.hidden = true;
    paymentMethodCard.hidden = true;
    document.querySelector("#summary-empty").hidden = false;
    document.querySelector("#summary-empty p").textContent =
      "Preview isi ulang muncul setelah nomor HP dan produk dipilih.";
    document.querySelector("#summary-details").hidden = true;
    document.querySelector("#spp-summary-details").hidden = true;
    document.querySelector("#topup-summary-details").hidden = true;
    topupProductError.hidden = true;
    topupProductError.textContent = "";
    resetPaymentSelection();
  }

  function createTopupPreview(event) {
    event.preventDefault();
    if (paymentProcessing) {
      return;
    }

    topupPhoneTouched = true;
    const phoneError = validateTopupPhone();
    const product = getSelectedTopupProduct();
    const customError = validateCustomTopupAmount();
    topupProductError.textContent = "";
    topupProductError.hidden = true;

    if (!product) {
      topupProductError.textContent = customError
        ? "Perbaiki nominal custom sebelum melanjutkan."
        : selectedTopupMode === "data"
          ? "Pilih salah satu paket data untuk melanjutkan."
          : "Pilih nominal pulsa atau masukkan nominal custom.";
      topupProductError.hidden = false;
    }

    if (phoneError || !product) {
      showToast(phoneError || topupProductError.textContent, "error");
      return;
    }

    const providerId = phoneProviders[topupPhoneInput.value.trim().slice(0, 4)];
    const provider = getProviderDetails(providerId);
    clearTopupPreview();
    currentTopup = {
      type: product.type,
      phone: topupPhoneInput.value.trim(),
      provider: providerId,
      providerName: provider.name,
      productName: product.name,
      amount: product.amount,
      total: product.amount
    };

    document.querySelector("#topup-summary-provider").textContent = provider.name;
    document.querySelector("#topup-summary-type").textContent =
      product.type === "data" ? "Paket Data" : "Pulsa";
    document.querySelector("#topup-summary-phone").textContent = currentTopup.phone;
    document.querySelector("#topup-summary-product").textContent = product.name;
    document.querySelector("#topup-summary-price").textContent = MahapayUtils.formatRupiah(product.amount);
    document.querySelector("#topup-summary-icon").textContent = provider.mark.toUpperCase();
    document.querySelector("#summary-empty").hidden = true;
    document.querySelector("#summary-details").hidden = true;
    document.querySelector("#spp-summary-details").hidden = true;
    document.querySelector("#topup-summary-details").hidden = false;
    sharedPaymentControls.hidden = false;
    paymentMethodCard.hidden = false;
    payBillButton.querySelector(".button-label").textContent = "Bayar Sekarang";
    showToast("Ringkasan isi ulang siap diperiksa.", "info");
  }

  function setTopupInputsDisabled(disabled) {
    topupPhoneInput.disabled = disabled;
    topupForm.querySelectorAll(".topup-tab, .topup-denomination, .topup-plan-option").forEach(function (control) {
      control.disabled = disabled;
    });
    topupCustomAmount.disabled = disabled;
    topupPreviewButton.disabled = disabled;
  }

  function setSppNimError(message) {
    const error = document.querySelector("#spp-nim-error");
    error.textContent = message;
    error.hidden = !message;
    sppNimInput.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateSppNim() {
    const value = sppNimInput.value.trim();
    let message = "";

    if (!value) {
      message = "Masukkan NIM untuk melihat tagihan semester.";
    } else if (!/^\d+$/.test(value)) {
      message = "NIM hanya boleh berisi angka.";
    } else if (value.length !== 12) {
      message = "NIM harus terdiri dari 12 digit angka.";
    }

    document.querySelector("#spp-nim-count").textContent = value.length + "/12";
    setSppNimError(sppNimTouched ? message : "");
    return message;
  }

  function isSppInstallmentPaid(installment) {
    const paidIds = appState ? appState.paidSppInstallments : [];
    return isPaidStatus(installment.status) || paidIds.includes(installment.id);
  }

  function clearSppSearchResult() {
    currentSppNim = "";
    currentSppPayment = null;
    selectedSppInstallments = [];
    sppInstallmentsCard.hidden = true;
    sppRows.replaceChildren();
    sharedPaymentControls.hidden = true;
    paymentMethodCard.hidden = true;
    resetPaymentSelection();
    updateSppSummary();
  }

  function clearSppSelection() {
    currentSppPayment = null;
    selectedSppInstallments = [];
    sharedPaymentControls.hidden = true;
    paymentMethodCard.hidden = true;
    resetPaymentSelection();

    if (currentSppNim && billData.spp[currentSppNim]) {
      renderSppInstallments();
    } else {
      updateSppSummary();
    }
  }

  function updateSppSummary() {
    const summaryEmpty = document.querySelector("#summary-empty");
    const summaryEmptyText = summaryEmpty.querySelector("p");
    const sppSummaryDetails = document.querySelector("#spp-summary-details");
    const summaryItems = document.querySelector("#spp-summary-items");
    const selectedItems = currentSppPayment ? currentSppPayment.installments : [];

    document.querySelector("#summary-details").hidden = true;
    document.querySelector("#topup-summary-details").hidden = true;
    summaryEmpty.hidden = selectedItems.length > 0;
    sppSummaryDetails.hidden = selectedItems.length === 0;

    if (!currentSppNim) {
      summaryEmptyText.textContent = "Cari NIM dan pilih cicilan yang belum lunas untuk membuat ringkasan pembayaran.";
    } else if (selectedItems.length === 0) {
      summaryEmptyText.textContent = "Pilih satu atau beberapa cicilan yang belum lunas untuk melihat total pembayaran.";
    }

    if (selectedItems.length === 0) {
      summaryItems.replaceChildren();
      document.querySelector("#spp-summary-total").textContent = MahapayUtils.formatRupiah(0);
      document.querySelector("#spp-summary-count").textContent = "0";
      payBillButton.querySelector(".button-label").textContent = "Pilih Cicilan";
      return;
    }

    document.querySelector("#spp-summary-nim").textContent = "NIM " + currentSppPayment.nim;
    document.querySelector("#spp-summary-count").textContent = selectedItems.length + " cicilan";
    document.querySelector("#spp-summary-total").textContent = MahapayUtils.formatRupiah(currentSppPayment.total);
    payBillButton.querySelector(".button-label").textContent = "Bayar Sekarang";

    const itemsFragment = document.createDocumentFragment();
    selectedItems.forEach(function (item) {
      const itemRow = document.createElement("div");
      const description = document.createElement("span");
      const amount = document.createElement("strong");
      itemRow.className = "spp-summary-item";
      description.textContent = item.desc;
      amount.textContent = MahapayUtils.formatRupiah(item.amount);
      itemRow.append(description, amount);
      itemsFragment.appendChild(itemRow);
    });
    summaryItems.replaceChildren(itemsFragment);
  }

  function updateSppSelection() {
    const installments = billData.spp[currentSppNim] || [];
    selectedSppInstallments = Array.from(
      document.querySelectorAll(".spp-installment-checkbox:checked:not(:disabled)")
    ).map(function (checkbox) {
      return checkbox.value;
    });
    const selectedItems = installments.filter(function (item) {
      return selectedSppInstallments.includes(item.id) && !isSppInstallmentPaid(item);
    });

    currentSppPayment = selectedItems.length
      ? {
          nim: currentSppNim,
          installments: selectedItems,
          total: selectedItems.reduce(function (total, item) { return total + item.amount; }, 0)
        }
      : null;

    resetPaymentSelection();
    sharedPaymentControls.hidden = selectedItems.length === 0;
    paymentMethodCard.hidden = selectedItems.length === 0;
    updateSppSummary();
  }

  function renderSppInstallments() {
    const installments = billData.spp[currentSppNim] || [];
    const unpaidCount = installments.filter(function (item) {
      return !isSppInstallmentPaid(item);
    }).length;
    const fragment = document.createDocumentFragment();

    installments.forEach(function (item, index) {
      const paid = isSppInstallmentPaid(item);
      const row = document.createElement("tr");
      const numberCell = document.createElement("td");
      const descriptionCell = document.createElement("td");
      const amountCell = document.createElement("td");
      const statusCell = document.createElement("td");
      const checkboxCell = document.createElement("td");
      const description = document.createElement("span");
      const status = document.createElement("span");
      const checkbox = document.createElement("input");

      numberCell.textContent = String(index + 1).padStart(2, "0");
      description.className = "spp-row-description";
      description.textContent = item.desc;
      descriptionCell.appendChild(description);
      amountCell.className = "spp-amount-cell";
      amountCell.textContent = MahapayUtils.formatRupiah(item.amount);
      status.className = paid ? "spp-status is-paid" : "spp-status is-unpaid";
      status.textContent = paid ? "Lunas" : "Belum Lunas";
      statusCell.appendChild(status);
      checkbox.type = "checkbox";
      checkbox.className = "spp-installment-checkbox";
      checkbox.value = item.id;
      checkbox.checked = selectedSppInstallments.includes(item.id) && !paid;
      checkbox.disabled = paid || paymentProcessing;
      checkbox.setAttribute("aria-label", "Pilih " + item.desc);
      checkbox.addEventListener("change", updateSppSelection);
      checkboxCell.appendChild(checkbox);
      row.append(numberCell, descriptionCell, amountCell, statusCell, checkboxCell);
      fragment.appendChild(row);
    });

    sppRows.replaceChildren(fragment);
    document.querySelector("#spp-student-nim").textContent = "NIM " + currentSppNim;
    document.querySelector("#spp-installment-count").textContent =
      installments.length + " cicilan · " + unpaidCount + " belum lunas";
    document.querySelector("#spp-all-paid-message").hidden = unpaidCount > 0;
    document.querySelector("#spp-selection-hint").hidden = unpaidCount === 0;
    sppSelectAllButton.disabled = unpaidCount === 0 || paymentProcessing;
    sppSelectAllButton.textContent = unpaidCount === 0
      ? "Semua cicilan lunas"
      : "Pilih semua yang belum lunas";
    sppInstallmentsCard.hidden = false;
    updateSppSummary();
  }

  async function searchSppBills(event) {
    event.preventDefault();
    sppNimTouched = true;

    const nimError = validateSppNim();
    if (nimError) {
      showToast(nimError, "error");
      return;
    }

    const nim = sppNimInput.value.trim();
    clearSppSearchResult();
    setButtonLoading(sppSearchButton, true, "Memuat tagihan...");
    sppSearchForm.setAttribute("aria-busy", "true");
    sppLoadingState.hidden = false;
    sppLoadingState.setAttribute("aria-busy", "true");
    sppNimInput.disabled = true;

    await MahapayUtils.wait(850 + Math.floor(Math.random() * 651));

    setButtonLoading(sppSearchButton, false, "Lihat Tagihan Semester");
    sppSearchForm.removeAttribute("aria-busy");
    sppLoadingState.hidden = true;
    sppLoadingState.setAttribute("aria-busy", "false");
    sppNimInput.disabled = false;

    const installments = billData.spp[nim];
    if (!installments) {
      const message = "NIM " + nim + " tidak terdaftar. Periksa kembali nomor yang dimasukkan.";
      setSppNimError(message);
      showToast(message, "error");
      return;
    }

    currentSppNim = nim;
    selectedSppInstallments = [];
    currentSppPayment = null;
    renderSppInstallments();
    showToast("Tagihan semester berhasil dimuat.", "info");
  }

  function setSppCodeError(message) {
    const error = document.querySelector("#spp-code-error");
    error.textContent = message;
    error.hidden = !message;
    sppBillCodeInput.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateSppBillCode() {
    const code = sppBillCodeInput.value.trim();
    let message = "";

    if (!code) {
      message = "Masukkan kode tagihan.";
    } else if (!/^\d+$/.test(code)) {
      message = "Kode tagihan hanya boleh berisi angka.";
    } else if (code.length !== 15) {
      message = "Kode tagihan harus terdiri dari 15 digit.";
    }

    setSppCodeError(sppBillCodeTouched ? message : "");
    return message;
  }

  function lookupSppBillCode(event) {
    event.preventDefault();
    sppBillCodeTouched = true;

    const codeError = validateSppBillCode();
    if (codeError) {
      showToast(codeError, "error");
      return;
    }

    const code = sppBillCodeInput.value.trim();
    const detail = kodeTagihan[code];
    const details = document.querySelector("#spp-code-details");

    if (!detail) {
      details.hidden = true;
      const message = "Kode tagihan tidak ditemukan. Periksa kembali 15 digit kode.";
      setSppCodeError(message);
      showToast(message, "error");
      return;
    }

    setSppCodeError("");
    document.querySelector("#spp-detail-code").textContent = code;
    document.querySelector("#spp-detail-nim").textContent = detail.nim;
    document.querySelector("#spp-detail-type").textContent = detail.jenis;
    document.querySelector("#spp-detail-semester").textContent = detail.semester;
    document.querySelector("#spp-detail-amount").textContent = MahapayUtils.formatRupiah(detail.jumlah);
    const status = document.querySelector("#spp-detail-status");
    status.textContent = detail.status;
    status.className = isPaidStatus(detail.status) ? "spp-status is-paid" : "spp-status is-unpaid";
    details.hidden = false;
    showToast("Detail kode tagihan berhasil ditemukan.", "info");
  }

  async function checkBill(event) {
    event.preventDefault();
    identifierTouched = true;

    const identifierErrorMessage = validateIdentifier();
    if (identifierErrorMessage) {
      showToast(identifierErrorMessage, "error");
      return;
    }

    const category = getSelectedCategory();
    const identifier = billIdentifier.value.trim();
    clearBillDetails();
    setIdentifierError("");
    setButtonLoading(checkBillButton, true, "Mengecek tagihan...");
    billForm.setAttribute("aria-busy", "true");
    billLoadingState.hidden = false;
    billLoadingState.setAttribute("aria-busy", "true");
    billIdentifier.disabled = true;
    document.querySelectorAll('input[name="billCategory"]').forEach(function (radio) {
      radio.disabled = true;
    });

    // Waktu tunggu bervariasi agar simulasi terasa seperti pengecekan layanan.
    const loadingTime = 800 + Math.floor(Math.random() * 701);
    await MahapayUtils.wait(loadingTime);

    const bill = getBill(category, identifier);
    setButtonLoading(checkBillButton, false, "Cek Tagihan");
    billForm.removeAttribute("aria-busy");
    billLoadingState.hidden = true;
    billLoadingState.setAttribute("aria-busy", "false");
    billIdentifier.disabled = false;
    document.querySelectorAll('input[name="billCategory"]').forEach(function (radio) {
      radio.disabled = false;
    });

    if (!bill) {
      const message = "Data tagihan tidak ditemukan. Periksa kembali nomor pelanggan.";
      setIdentifierError(message);
      showToast(message, "error");
      return;
    }

    if (isPaidStatus(bill.status) || wasPaidPreviously(bill)) {
      setIdentifierError("Tagihan ini sudah lunas dan tidak dapat dibayar kembali.");
      showToast("Tagihan sudah lunas. Tidak ada pembayaran yang diproses.", "error");
      return;
    }

    renderBill(bill);
    showToast("Tagihan berhasil ditemukan. Periksa detail sebelum membayar.", "info");
  }

  function showPaymentError(message) {
    paymentFeedback.textContent = message;
    paymentFeedback.hidden = false;
    summaryPaymentError.textContent = message;
    summaryPaymentError.hidden = false;
    showToast(message, "error");
  }

  function clearPaymentError() {
    paymentFeedback.hidden = true;
    summaryPaymentError.hidden = true;
    paymentFeedback.textContent = "";
    summaryPaymentError.textContent = "";
  }

  function createVirtualAccount() {
    const timePart = String(Date.now()).slice(-8);
    const randomPart = String(Math.floor(Math.random() * 1000000)).padStart(6, "0");
    return "88" + timePart + randomPart;
  }

  function createCashCode() {
    const timePart = String(Date.now()).slice(-8);
    const randomPart = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
    return "MP" + timePart + randomPart;
  }

  function startQrisCountdown() {
    window.clearInterval(qrisTimer);
    let remainingSeconds = 300;
    const countdown = document.querySelector("#qris-countdown");
    const expiryNote = document.querySelector("#qris-expiry-note");

    expiryNote.textContent = "Kode berlaku selama 5 menit.";
    expiryNote.classList.remove("is-expired");
    countdown.textContent = "05:00";

    qrisTimer = window.setInterval(function () {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        window.clearInterval(qrisTimer);
        qrisTimer = 0;
        countdown.textContent = "00:00";
        expiryNote.textContent = "Kode QRIS kedaluwarsa. Pilih QRIS kembali untuk membuat kode baru.";
        expiryNote.classList.add("is-expired");
        return;
      }

      const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
      const seconds = String(remainingSeconds % 60).padStart(2, "0");
      countdown.textContent = minutes + ":" + seconds;
    }, 1000);
  }

  function renderPaymentInstructions(method) {
    selectedMethod = method;
    clearPaymentError();
    window.clearInterval(qrisTimer);
    qrisTimer = 0;
    paymentInstructions.hidden = false;
    document.querySelector("#va-instructions").hidden = method !== "va";
    document.querySelector("#qris-instructions").hidden = method !== "qris";
    document.querySelector("#cash-instructions").hidden = method !== "cash";

    if (method === "va") {
      if (!generatedCodes.va) {
        generatedCodes.va = createVirtualAccount();
      }
      document.querySelector("#instruction-title").textContent = "Bayar dengan Virtual Account";
      document.querySelector("#instruction-subtitle").textContent = "Gunakan nomor VA ini melalui BCA, BNI, atau Mandiri.";
      document.querySelector("#virtual-account-number").textContent = generatedCodes.va;
    } else if (method === "qris") {
      document.querySelector("#instruction-title").textContent = "Bayar dengan QRIS";
      document.querySelector("#instruction-subtitle").textContent = "Pindai kode QR simulasi menggunakan aplikasi pembayaran.";
      const qrContainer = document.querySelector("#qris-code");
      const qrError = document.querySelector("#qris-error");
      qrContainer.replaceChildren();
      qrError.hidden = true;
      qrisReady = false;

      if (typeof QRCode === "undefined") {
        qrError.textContent = "QRIS tidak dapat dibuat karena pustaka QR belum termuat. Pilih metode lain atau muat ulang halaman.";
        qrError.hidden = false;
      } else {
        try {
          const paymentIdentifier = currentPaymentContext === "spp"
            ? currentSppPayment.nim
            : currentPaymentContext === "pulsa"
              ? currentTopup.phone
              : currentBill.identifier;
          const paymentTotal = currentPaymentContext === "spp"
            ? currentSppPayment.total
            : currentPaymentContext === "pulsa"
              ? currentTopup.total
              : currentBill.total;
          new QRCode(qrContainer, {
            text: "MAHAPAY|" + paymentIdentifier + "|" + paymentTotal + "|" + createCashCode(),
            width: 120,
            height: 120,
            colorDark: getThemeColor("--color-qr-dark"),
            colorLight: getThemeColor("--color-qr-light"),
            correctLevel: QRCode.CorrectLevel.M
          });
          qrisReady = true;
        } catch (error) {
          console.error("Mahapay gagal membuat kode QRIS.", error);
          qrError.textContent = "Kode QRIS gagal dibuat. Pilih metode pembayaran lain.";
          qrError.hidden = false;
        }
      }

      startQrisCountdown();
    } else {
      if (!generatedCodes.cash) {
        generatedCodes.cash = createCashCode();
      }
      document.querySelector("#instruction-title").textContent = "Bayar di Kasir";
      document.querySelector("#instruction-subtitle").textContent = "Tunjukkan kode pembayaran kepada kasir mitra.";
      document.querySelector("#cash-payment-code").textContent = generatedCodes.cash;
    }
  }

  function copyPaymentCode(value, label) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      showToast("Clipboard tidak tersedia. Silakan salin " + label + " secara manual.", "error");
      return;
    }

    navigator.clipboard.writeText(value).then(function () {
      showToast(label + " berhasil disalin.", "success");
    }).catch(function (error) {
      console.error("Mahapay tidak dapat menyalin kode pembayaran.", error);
      showToast("Kode tidak dapat disalin. Silakan salin secara manual.", "error");
    });
  }

  function createTransactionReference() {
    const timePart = String(Date.now()).slice(-10);
    const randomPart = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
    return "MPY" + timePart + randomPart;
  }

  function fillReceipt(transaction) {
    const isBalanceTopup = transaction.category === "topup";
    const isMobileTopup = transaction.category === "pulsa";
    const successful = isSuccessfulTransaction(transaction);
    const receiptStatus = document.querySelector("#receipt-status");
    document.querySelector("#receipt-heading").textContent = isBalanceTopup
      ? "Saldo berhasil ditambahkan!"
      : isMobileTopup
        ? transaction.productType === "data" ? "Paket data berhasil dibeli!" : "Pulsa berhasil diisi!"
        : transaction.category === "spp" ? "Pembayaran SPP berhasil!" : "Tagihanmu sudah lunas!";
    document.querySelector("#receipt-kicker").textContent = isBalanceTopup
      ? "TOP UP SALDO BERHASIL"
      : "PEMBAYARAN BERHASIL";
    document.querySelector("#receipt-description").textContent = isBalanceTopup
      ? "Saldo Mahapay berhasil diperbarui."
      : "Terima kasih sudah membayar lewat Mahapay.";
    receiptStatus.textContent = successful
      ? (isBalanceTopup || isMobileTopup ? "Berhasil" : "Lunas")
      : getTransactionStatusLabel(transaction);
    receiptStatus.classList.toggle("is-success", successful);
    receiptStatus.classList.toggle("is-failed", !successful);
    document.querySelector("#receipt-reference").textContent = transaction.reference;
    document.querySelector("#receipt-service").textContent = transaction.service;
    document.querySelector("#receipt-customer-code").previousElementSibling.textContent =
      isBalanceTopup ? "Jenis transaksi" : isMobileTopup ? "Nomor tujuan" : "Nomor pelanggan";
    document.querySelector("#receipt-customer-code").textContent = isBalanceTopup
      ? "Top Up Saldo"
      : transaction.category === "spp" ? "NIM " + transaction.billId : transaction.billId;
    document.querySelector("#receipt-customer-name").previousElementSibling.textContent =
      isBalanceTopup ? "Tujuan" : isMobileTopup ? "Produk" : "Nama";
    document.querySelector("#receipt-customer-name").textContent =
      isBalanceTopup ? "Saldo Mahapay" : isMobileTopup ? transaction.productName : transaction.customerName;
    document.querySelector("#receipt-method").previousElementSibling.textContent =
      isBalanceTopup ? "Sumber dana" : "Metode pembayaran";
    document.querySelector("#receipt-method").textContent =
      isBalanceTopup ? transaction.fundingSource : transaction.paymentMethod;
    document.querySelector("#receipt-date").textContent = MahapayUtils.formatDateTime(transaction.paidAt);
    document.querySelector("#receipt-total-label").textContent =
      isBalanceTopup ? "Saldo bertambah" : "Total dibayar";
    document.querySelector("#receipt-total").textContent = MahapayUtils.formatRupiah(transaction.total);
  }

  function validateBalanceTopupAmount() {
    const value = balanceTopupAmount.value.trim();
    let message = "";
    let amount = 0;

    if (!value) {
      message = "Masukkan nominal saldo yang ingin ditambahkan.";
    } else if (!/^\d+$/.test(value)) {
      message = "Nominal harus berupa angka bulat tanpa titik atau koma.";
    } else {
      amount = Number(value);
      if (!Number.isSafeInteger(amount)) {
        message = "Nominal tidak valid. Masukkan angka bulat.";
      } else if (amount < 10000) {
        message = "Minimal tambah saldo adalah Rp10.000.";
      } else if (amount > 10000000) {
        message = "Maksimal tambah saldo adalah Rp10.000.000.";
      }
    }

    const shouldShowError = balanceTopupAttempted;
    balanceTopupAmountError.textContent = shouldShowError ? message : "";
    balanceTopupAmountError.hidden = !shouldShowError || !message;
    balanceTopupAmount.setAttribute("aria-invalid", String(shouldShowError && Boolean(message)));
    balanceTopupAmount.parentElement.classList.toggle("is-invalid", shouldShowError && Boolean(message));
    return { valid: !message, amount: amount };
  }

  function updateBalanceTopupFundingSelection() {
    balanceTopupForm.querySelectorAll(".balance-topup-funding-option").forEach(function (option) {
      const radio = option.querySelector('input[name="balanceFundingSource"]');
      option.classList.toggle("is-selected", radio.checked);
    });
  }

  function setBalanceTopupProcessing(isProcessing) {
    balanceTopupProcessing = isProcessing;
    balanceTopupForm.querySelectorAll("input, button").forEach(function (control) {
      control.disabled = isProcessing;
    });
    balanceTopupSubmitButton.classList.toggle("is-loading", isProcessing);
    balanceTopupSubmitButton.setAttribute("aria-busy", String(isProcessing));
    balanceTopupSubmitButton.querySelector(".button-label").textContent =
      isProcessing ? "Memproses..." : "Tambah Saldo";
  }

  async function submitBalanceTopup(event) {
    event.preventDefault();
    if (balanceTopupProcessing) {
      return;
    }

    balanceTopupAttempted = true;
    const validation = validateBalanceTopupAmount();
    if (!validation.valid) {
      balanceTopupAmount.focus();
      return;
    }
    if (!appState) {
      showToast("Penyimpanan lokal tidak tersedia. Saldo tidak dapat ditambahkan.", "error");
      return;
    }

    const fundingSource = balanceTopupForm.querySelector('input[name="balanceFundingSource"]:checked').value;
    setBalanceTopupProcessing(true);
    await MahapayUtils.wait(1000);

    const reference = createTransactionReference();
    const transaction = {
      reference: reference,
      category: "topup",
      direction: "income",
      service: "Top Up Saldo",
      billId: reference,
      customerName: "Saldo Mahapay",
      productName: "",
      productType: "",
      fundingSource: fundingSource,
      amount: validation.amount,
      penalty: 0,
      total: validation.amount,
      paymentMethod: fundingSource,
      paidAt: new Date().toISOString(),
      status: "Berhasil"
    };
    const nextState = Object.assign({}, appState, {
      balance: appState.balance + validation.amount,
      transactions: [transaction].concat(appState.transactions)
    });

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextState));
    } catch (error) {
      console.error("Mahapay gagal menyimpan top up saldo.", error);
      setBalanceTopupProcessing(false);
      showToast("Top up gagal disimpan. Periksa ruang penyimpanan browser lalu coba lagi.", "error");
      return;
    }

    appState = nextState;
    updateBalanceDisplay();
    renderDashboardAnalytics();
    renderHistory();
    setBalanceTopupProcessing(false);
    balanceTopupModal.close();
    showToast("Saldo berhasil ditambahkan " + MahapayUtils.formatRupiah(validation.amount) + ".", "success");
  }

  async function payBill() {
    const sppPayment = currentPaymentContext === "spp" ? currentSppPayment : null;
    const topupPayment = currentPaymentContext === "pulsa" ? currentTopup : null;
    const billPayment = currentPaymentContext === "bill" ? currentBill : null;

    if (currentPaymentContext === "spp" && !sppPayment) {
      showPaymentError("Pilih satu atau beberapa cicilan yang belum lunas terlebih dahulu.");
      return;
    }

    if (currentPaymentContext === "pulsa" && !topupPayment) {
      showPaymentError("Lengkapi nomor HP dan pilih produk untuk melihat ringkasan isi ulang.");
      return;
    }

    if (!selectedMethod) {
      showPaymentError("Pilih metode pembayaran terlebih dahulu sebelum membayar.");
      return;
    }

    if (!sppPayment && !topupPayment && !billPayment) {
      showPaymentError(currentPaymentContext === "pulsa"
        ? "Lengkapi nomor HP dan pilih produk untuk melihat ringkasan isi ulang."
        : "Cek nomor pelanggan terlebih dahulu untuk melihat tagihan.");
      return;
    }

    if (!appState) {
      showPaymentError("Penyimpanan lokal tidak tersedia. Pembayaran tidak dapat diproses.");
      return;
    }

    if (selectedMethod === "qris" && !qrisReady) {
      showPaymentError("Kode QRIS belum siap. Pilih metode pembayaran lain atau coba kembali.");
      return;
    }

    if (selectedMethod === "qris" && !qrisTimer) {
      showPaymentError("Kode QRIS sudah kedaluwarsa. Pilih QRIS kembali untuk membuat kode baru.");
      return;
    }

    const paymentTotal = sppPayment
      ? sppPayment.total
      : topupPayment
        ? topupPayment.total
        : billPayment.total;
    if (appState.balance < paymentTotal) {
      showPaymentError("Saldo simulasi tidak cukup untuk membayar tagihan ini.");
      return;
    }

    const installmentIds = sppPayment
      ? sppPayment.installments.map(function (item) { return item.id; })
      : [];
    const transactionCategory = sppPayment ? "spp" : topupPayment ? "pulsa" : billPayment.category;
    const transactionService = sppPayment
      ? "Biaya Kuliah / SPP"
      : topupPayment
        ? (topupPayment.type === "data" ? "Paket Data · " : "Pulsa · ") + topupPayment.providerName
        : billPayment.category === "seminar"
          ? categoryLabels.seminar + " · " + billPayment.event
          : categoryLabels[billPayment.category];
    const transactionBillId = sppPayment
      ? sppPayment.nim
      : topupPayment
        ? topupPayment.phone
        : billPayment.identifier;
    const transactionCustomer = sppPayment
      ? "Mahasiswa " + sppPayment.nim
      : topupPayment
        ? "Pengguna Mahapay"
        : billPayment.name;
    const transactionAmount = sppPayment
      ? paymentTotal
      : topupPayment
        ? paymentTotal
        : billPayment.amount;
    const transactionPenalty = sppPayment || topupPayment ? 0 : billPayment.penalty;
    const transactionMethod = selectedMethod;

    clearPaymentError();
    paymentProcessing = true;
    payBillButton.disabled = true;
    payBillButton.classList.add("is-loading");
    payBillButton.setAttribute("aria-busy", "true");
    payBillButton.querySelector(".button-label").textContent = "Memproses pembayaran...";
    if (sppPayment) {
      sppNimInput.disabled = true;
      sppSelectAllButton.disabled = true;
      document.querySelectorAll(".spp-installment-checkbox").forEach(function (checkbox) {
        checkbox.disabled = true;
      });
    } else if (topupPayment) {
      setTopupInputsDisabled(true);
    } else {
      billIdentifier.disabled = true;
      document.querySelectorAll('input[name="billCategory"]').forEach(function (radio) {
        radio.disabled = true;
      });
    }
    document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
      radio.disabled = true;
    });

    await MahapayUtils.wait(1100);

    const transaction = {
      reference: createTransactionReference(),
      category: transactionCategory,
      service: transactionService,
      billId: transactionBillId,
      installmentIds: installmentIds,
      customerName: transactionCustomer,
      productName: topupPayment ? topupPayment.productName : "",
      productType: topupPayment ? topupPayment.type : "",
      amount: transactionAmount,
      penalty: transactionPenalty,
      total: paymentTotal,
      paymentMethod: paymentLabels[transactionMethod],
      paidAt: new Date().toISOString(),
      status: "Berhasil"
    };
    const nextState = {
      balance: appState.balance - paymentTotal,
      transactions: [transaction].concat(appState.transactions),
      paidSppInstallments: sppPayment
        ? Array.from(new Set(appState.paidSppInstallments.concat(installmentIds)))
        : appState.paidSppInstallments
    };

    try {
      // Simpan saldo dan transaksi dalam satu record agar keduanya tetap konsisten.
      window.localStorage.setItem(storageKey, JSON.stringify(nextState));
    } catch (error) {
      console.error("Mahapay gagal menyimpan transaksi.", error);
      showPaymentError("Transaksi tidak tersimpan. Periksa ruang penyimpanan browser lalu coba lagi.");
      paymentProcessing = false;
      payBillButton.disabled = false;
      payBillButton.classList.remove("is-loading");
      payBillButton.removeAttribute("aria-busy");
      payBillButton.querySelector(".button-label").textContent = "Bayar Sekarang";
      if (sppPayment) {
        sppNimInput.disabled = false;
        renderSppInstallments();
      } else if (topupPayment) {
        setTopupInputsDisabled(false);
      } else {
        billIdentifier.disabled = false;
        document.querySelectorAll('input[name="billCategory"]').forEach(function (radio) {
          radio.disabled = false;
        });
      }
      document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
        radio.disabled = false;
      });
      return;
    }

    appState = nextState;
    updateBalanceDisplay();
    renderDashboardAnalytics();
    renderHistory();
    paymentProcessing = false;
    if (sppPayment) {
      selectedSppInstallments = [];
      currentSppPayment = null;
      sharedPaymentControls.hidden = true;
      paymentMethodCard.hidden = true;
      resetPaymentSelection();
      sppNimInput.disabled = false;
      renderSppInstallments();
    } else if (topupPayment) {
      setTopupInputsDisabled(false);
      clearTopupPreview();
    } else {
      currentBill.status = "paid";
      document.querySelector("#bill-result-card .bill-status-pill").textContent = "Lunas";
      document.querySelector("#bill-result-card .bill-status-pill").classList.add("status-success");
      document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
        radio.disabled = true;
      });
      billIdentifier.disabled = false;
      document.querySelectorAll('input[name="billCategory"]').forEach(function (radio) {
        radio.disabled = false;
      });
    }
    payBillButton.classList.remove("is-loading");
    payBillButton.removeAttribute("aria-busy");
    if (billPayment) {
      payBillButton.disabled = true;
      payBillButton.querySelector(".button-label").textContent = "Tagihan Sudah Dibayar";
    }
    fillReceipt(transaction);
    receiptModal.showModal();
    showToast("Pembayaran berhasil. Struk transaksi siap dilihat.", "success");
  }

  navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (paymentProcessing) {
        showToast("Tunggu sampai pembayaran selesai diproses.", "error");
        return;
      }
      navigateTo(link.dataset.view, true);
      if (link.dataset.billCategory) {
        const categoryRadio = document.querySelector(
          'input[name="billCategory"][value="' + link.dataset.billCategory + '"]'
        );
        if (categoryRadio && !categoryRadio.checked) {
          categoryRadio.checked = true;
          updateCategoryInput();
        }
      }
    });
  });

  menuToggle.addEventListener("click", function () {
    const isOpen = sidebar.classList.toggle("is-open");
    sidebarBackdrop.hidden = !isOpen;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    updateSidebarAccessibility();
    if (isOpen) {
      sidebar.querySelector(".nav-link").focus();
    }
  });

  sidebarBackdrop.addEventListener("click", function () {
    closeMobileMenu();
    menuToggle.focus();
  });

  window.addEventListener("resize", function () {
    if (!window.matchMedia("(max-width: 760px)").matches) {
      closeMobileMenu();
    } else {
      updateSidebarAccessibility();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (balanceTopupModal.open) {
        event.preventDefault();
        if (!balanceTopupProcessing) {
          balanceTopupModal.close();
        }
        return;
      }
      if (receiptModal.open) {
        event.preventDefault();
        receiptModal.close();
        return;
      }
      if (clearHistoryModal.open) {
        event.preventDefault();
        clearHistoryModal.close();
        showToast("Penghapusan riwayat dibatalkan.", "info");
        return;
      }
      if (sidebar.classList.contains("is-open")) {
        closeMobileMenu();
        menuToggle.focus();
        return;
      }
      closeMobileMenu();
    }
  });

  window.addEventListener("popstate", function () {
    if (paymentProcessing) {
      showToast("Tunggu sampai pembayaran selesai diproses.", "error");
      return;
    }
    navigateTo(window.location.hash.slice(1) || "beranda", false);
  });

  renderTopupProviderCards();
  renderTopupDenominations();
  updateTopupProvider();
  renderTopupDataPlans(currentDetectedProvider);

  topupPhoneInput.addEventListener("input", function () {
    if (currentTopup) {
      clearTopupPreview();
    }
    topupPhoneTouched = true;
    updateTopupProvider();
    validateTopupPhone();
  });

  topupPhoneInput.addEventListener("blur", function () {
    if (topupPhoneInput.value) {
      topupPhoneTouched = true;
      validateTopupPhone();
    }
  });

  const topupTabs = Array.from(document.querySelectorAll(".topup-tab"));
  topupTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      if (tab.dataset.mode === selectedTopupMode) {
        return;
      }

      selectedTopupMode = tab.dataset.mode;
      selectedTopupDenomination = 0;
      selectedDataPlan = null;
      topupCustomAmount.value = "";
      validateCustomTopupAmount();
      topupDenominationGrid.querySelectorAll(".topup-denomination").forEach(function (button) {
        button.classList.remove("is-selected");
        button.setAttribute("aria-pressed", "false");
      });
      document.querySelectorAll(".topup-tab").forEach(function (item) {
        const isSelected = item === tab;
        item.classList.toggle("is-active", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
        item.tabIndex = isSelected ? 0 : -1;
      });
      document.querySelector("#topup-pulsa-panel").hidden = selectedTopupMode !== "pulsa";
      document.querySelector("#topup-data-panel").hidden = selectedTopupMode !== "data";
      renderTopupDataPlans(currentDetectedProvider);
      clearTopupPreview();
    });

    tab.addEventListener("keydown", function (event) {
      const currentIndex = topupTabs.indexOf(tab);
      let nextIndex = currentIndex;
      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % topupTabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + topupTabs.length) % topupTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = topupTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      topupTabs[nextIndex].focus();
      topupTabs[nextIndex].click();
    });
  });

  topupDenominationGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".topup-denomination");
    if (!button) {
      return;
    }

    clearTopupPreview();
    selectedTopupDenomination = Number(button.dataset.amount);
    topupCustomAmount.value = "";
    validateCustomTopupAmount();
    topupDenominationGrid.querySelectorAll(".topup-denomination").forEach(function (item) {
      const isSelected = item === button;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    topupProductError.hidden = true;
  });

  topupCustomAmount.addEventListener("input", function () {
    if (currentTopup) {
      clearTopupPreview();
    }
    selectedTopupDenomination = 0;
    topupDenominationGrid.querySelectorAll(".topup-denomination").forEach(function (button) {
      button.classList.remove("is-selected");
      button.setAttribute("aria-pressed", "false");
    });
    validateCustomTopupAmount();
    topupProductError.hidden = true;
  });

  topupPlanGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".topup-plan-option");
    if (!button) {
      return;
    }

    const plan = (phoneDataPlans[currentDetectedProvider] || []).find(function (item) {
      return item.id === button.dataset.planId;
    });
    if (!plan) {
      return;
    }

    clearTopupPreview();
    selectedDataPlan = Object.assign({ provider: currentDetectedProvider }, plan);
    topupPlanGrid.querySelectorAll(".topup-plan-option").forEach(function (item) {
      const isSelected = item === button;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    topupProductError.hidden = true;
  });

  topupForm.addEventListener("submit", createTopupPreview);

  document.querySelectorAll('input[name="billCategory"]').forEach(function (radio) {
    radio.addEventListener("change", updateCategoryInput);
  });

  billIdentifier.addEventListener("input", function () {
    if (currentBill) {
      clearBillDetails();
    }
    identifierTouched = true;
    validateIdentifier();
  });

  billIdentifier.addEventListener("blur", function () {
    if (billIdentifier.value) {
      identifierTouched = true;
      validateIdentifier();
    }
  });

  billForm.addEventListener("submit", checkBill);

  sppNimInput.addEventListener("input", function () {
    if (currentSppNim && sppNimInput.value.trim() !== currentSppNim) {
      clearSppSearchResult();
    }
    sppNimTouched = true;
    validateSppNim();
  });

  sppSearchForm.addEventListener("submit", searchSppBills);

  sppSelectAllButton.addEventListener("click", function () {
    const selectableCheckboxes = document.querySelectorAll(".spp-installment-checkbox:not(:disabled)");
    selectableCheckboxes.forEach(function (checkbox) {
      checkbox.checked = true;
    });
    updateSppSelection();
    showToast(selectableCheckboxes.length + " cicilan belum lunas dipilih.", "info");
  });

  sppBillCodeInput.addEventListener("input", function () {
    const displayedCode = document.querySelector("#spp-detail-code").textContent;
    if (displayedCode && sppBillCodeInput.value.trim() !== displayedCode) {
      document.querySelector("#spp-code-details").hidden = true;
    }
    sppBillCodeTouched = true;
    validateSppBillCode();
  });

  sppCodeForm.addEventListener("submit", lookupSppBillCode);

  historySearch.addEventListener("input", renderHistory);
  historyCategoryFilter.addEventListener("change", renderHistory);
  historyDateFrom.addEventListener("input", renderHistory);
  historyDateTo.addEventListener("input", renderHistory);
  historyStatusFilter.addEventListener("change", renderHistory);
  document.querySelector("#history-reset-filters").addEventListener("click", function () {
    historySearch.value = "";
    historyCategoryFilter.value = "all";
    historyDateFrom.value = "";
    historyDateTo.value = "";
    historyStatusFilter.value = "all";
    renderHistory();
    showToast("Filter riwayat berhasil direset.", "info");
  });

  historyTableBody.addEventListener("click", function (event) {
    const receiptButton = event.target.closest(".history-receipt-button");
    if (!receiptButton || !appState) {
      return;
    }

    const transaction = appState.transactions[Number(receiptButton.dataset.index)];
    if (!transaction) {
      return;
    }
    fillReceipt(transaction);
    receiptModal.showModal();
  });

  clearHistoryButton.addEventListener("click", function () {
    if (appState && appState.transactions.length > 0) {
      clearHistoryModal.showModal();
    }
  });
  document.querySelector("#cancel-clear-history").addEventListener("click", function () {
    clearHistoryModal.close();
    showToast("Penghapusan riwayat dibatalkan.", "info");
  });
  clearHistoryModal.addEventListener("keydown", trapDialogFocus);
  clearHistoryModal.addEventListener("close", restoreToastPosition);
  clearHistoryModal.addEventListener("cancel", function () {
    showToast("Penghapusan riwayat dibatalkan.", "info");
  });
  document.querySelector("#confirm-clear-history").addEventListener("click", clearTransactionHistory);

  balanceTopupModal.addEventListener("keydown", trapDialogFocus);
  balanceTopupModal.addEventListener("close", restoreToastPosition);
  balanceTopupModal.addEventListener("cancel", function (event) {
    if (balanceTopupProcessing) {
      event.preventDefault();
    }
  });
  document.querySelector("#close-balance-topup").addEventListener("click", function () {
    if (!balanceTopupProcessing) {
      balanceTopupModal.close();
    }
  });
  document.querySelector("#cancel-balance-topup").addEventListener("click", function () {
    if (!balanceTopupProcessing) {
      balanceTopupModal.close();
    }
  });
  document.querySelectorAll(".balance-topup-quick").forEach(function (button) {
    button.addEventListener("click", function () {
      balanceTopupAmount.value = button.dataset.amount;
      document.querySelectorAll(".balance-topup-quick").forEach(function (option) {
        option.setAttribute("aria-pressed", String(option === button));
      });
      validateBalanceTopupAmount();
    });
  });
  balanceTopupAmount.addEventListener("input", function () {
    document.querySelectorAll(".balance-topup-quick").forEach(function (button) {
      button.setAttribute("aria-pressed", "false");
    });
    validateBalanceTopupAmount();
  });
  balanceTopupForm.querySelectorAll('input[name="balanceFundingSource"]').forEach(function (radio) {
    radio.addEventListener("change", updateBalanceTopupFundingSelection);
  });
  updateBalanceTopupFundingSelection();
  balanceTopupForm.addEventListener("submit", submitBalanceTopup);

  document.querySelectorAll('input[name="paymentMethod"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (radio.checked) {
        renderPaymentInstructions(radio.value);
        showToast("Metode " + paymentLabels[radio.value] + " dipilih.", "info");
      }
    });
  });

  payBillButton.addEventListener("click", payBill);
  document.querySelector("#copy-va-button").addEventListener("click", function () {
    copyPaymentCode(generatedCodes.va, "nomor Virtual Account");
  });
  document.querySelector("#copy-cash-button").addEventListener("click", function () {
    copyPaymentCode(generatedCodes.cash, "kode pembayaran");
  });

  document.querySelector("#close-receipt-button").addEventListener("click", function () {
    receiptModal.close();
  });
  document.querySelector("#close-receipt-footer").addEventListener("click", function () {
    receiptModal.close();
  });
  receiptModal.addEventListener("keydown", trapDialogFocus);
  receiptModal.addEventListener("close", restoreToastPosition);
  document.querySelector("#download-receipt-pdf-button").addEventListener("click", downloadReceiptPdf);
  document.querySelector("#print-receipt-button").addEventListener("click", function () {
    window.print();
  });

  themeToggle.addEventListener("click", toggleTheme);
  document.querySelector(".notification-button").addEventListener("click", function () {
    showToast("Tidak ada notifikasi baru.", "info");
  });
  document.querySelector(".more-button").addEventListener("click", function () {
    showToast("Menu profil belum memiliki pengaturan tambahan.", "info");
  });
  document.querySelector("#dashboard-period-button").addEventListener("click", function () {
    showToast("Ringkasan Beranda menampilkan pengeluaran 7 hari terakhir.", "info");
  });
  document.querySelector("#balance-action-button").addEventListener("click", function () {
    balanceTopupForm.reset();
    balanceTopupAttempted = false;
    balanceTopupAmount.value = "";
    balanceTopupAmount.removeAttribute("aria-invalid");
    balanceTopupAmount.parentElement.classList.remove("is-invalid");
    balanceTopupAmountError.textContent = "";
    balanceTopupAmountError.hidden = true;
    document.querySelectorAll(".balance-topup-quick").forEach(function (button) {
      button.setAttribute("aria-pressed", "false");
    });
    updateBalanceTopupFundingSelection();
    balanceTopupModal.showModal();
    balanceTopupAmount.focus();
  });
  document.querySelector("#spending-period-button").addEventListener("click", function () {
    showToast("Grafik menampilkan pengeluaran 7 hari terakhir.", "info");
  });

  const initialView = window.location.hash.slice(1);
  if (initialView && document.querySelector("#view-" + initialView)) {
    navigateTo(initialView, false);
  } else {
    renderDashboardAnalytics();
  }
})();