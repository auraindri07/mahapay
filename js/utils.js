window.MahapayUtils = {
  formatRupiah: function (amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(amount);
  },
  formatDate: function (dateValue) {
    const date = new Date(dateValue + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
      return "Tidak tersedia";
    }

    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  },
  formatDateTime: function (dateValue) {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(dateValue));
  },
  wait: function (milliseconds) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, milliseconds);
    });
  }
};