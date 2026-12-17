// OM SAI RAM — Building All Material Service Interactive Script
(function () {
  const BUSINESS_WA_NUMBER = "919866462522";

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Estimator Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".estimator-panel");

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-tab");
      tabButtons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      panels.forEach(function (p) {
        p.classList.remove("active");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  // Brick Wall Calculator
  const wallAreaInput = document.getElementById("wallArea");
  const wallThicknessSelect = document.getElementById("wallThickness");
  const brickTypeSelect = document.getElementById("brickType");
  const includeWastageCheckbox = document.getElementById("includeWastage");

  const brickCountOutput = document.getElementById("brickCountOutput");
  const brickTypeOutput = document.getElementById("brickTypeOutput");
  const mortarSandOutput = document.getElementById("mortarSandOutput");
  const deliveryNoteOutput = document.getElementById("deliveryNoteOutput");
  const whatsappBrickBtn = document.getElementById("whatsappBrickBtn");

  let latestBrickSummary = {
    material: "Karimnagar Red Bricks",
    quantity: "5,250 bricks"
  };

  function calculateBricks() {
    const area = Math.max(0, parseFloat(wallAreaInput.value) || 0);
    const thickness = wallThicknessSelect.value;
    const brickType = brickTypeSelect.value;
    const addWastage = includeWastageCheckbox.checked;

    // Standard Indian masonry thumb rules:
    // 9" wall: ~10 bricks/sq.ft; 4.5" partition wall: ~5 bricks/sq.ft
    // Flyash modular bricks are slightly larger than standard clay bricks (~9 vs ~10 per sq.ft for 9" wall)
    let bricksPerSqFt = thickness === "9" ? 10 : 5;
    if (brickType === "Flyash Bricks") {
      bricksPerSqFt = thickness === "9" ? 9 : 4.5;
    }

    let rawBricks = area * bricksPerSqFt;
    if (addWastage) {
      rawBricks *= 1.05;
    }

    const totalBricks = Math.ceil(rawBricks / 10) * 10;
    // Mortar sand approx: ~0.175 CFT per sq.ft for 9" wall, ~0.09 CFT per sq.ft for 4.5" wall
    const sandPerSqFt = thickness === "9" ? 0.175 : 0.09;
    const mortarSandCft = Math.ceil(area * sandPerSqFt);

    let tripsText = "1 Tractor / Mini Tipper";
    if (totalBricks > 3500 && totalBricks <= 7000) {
      tripsText = "1–2 Tipper Trips";
    } else if (totalBricks > 7000) {
      const trips = Math.ceil(totalBricks / 4000);
      tripsText = trips + " Full Tipper Loads";
    }

    brickCountOutput.textContent = totalBricks.toLocaleString("en-IN");
    brickTypeOutput.textContent = brickType;
    mortarSandOutput.textContent = mortarSandCft.toLocaleString("en-IN") + " CFT";
    deliveryNoteOutput.textContent = tripsText;

    latestBrickSummary = {
      material: brickType,
      quantity: totalBricks.toLocaleString("en-IN") + " bricks (approx. " + area + " sq.ft, " + thickness + "\" wall)"
    };

    const waText =
      "Hello OM SAI RAM (Shankar Chavan), I estimated my requirement on your website:\n" +
      "- Material: " + brickType + "\n" +
      "- Wall Area: " + area + " sq.ft (" + thickness + "\" wall)\n" +
      "- Estimated Quantity: " + totalBricks.toLocaleString("en-IN") + " bricks\n" +
      "Please share today's rate and delivery charges.";

    whatsappBrickBtn.href = "https://wa.me/" + BUSINESS_WA_NUMBER + "?text=" + encodeURIComponent(waText);
  }

  [wallAreaInput, wallThicknessSelect, brickTypeSelect, includeWastageCheckbox].forEach(function (el) {
    if (el) el.addEventListener("input", calculateBricks);
    if (el) el.addEventListener("change", calculateBricks);
  });

  // Sand Load Estimator
  const sandWorkTypeSelect = document.getElementById("sandWorkType");
  const sandAreaInput = document.getElementById("sandArea");
  const sandCftOutput = document.getElementById("sandCftOutput");
  const sandTonsOutput = document.getElementById("sandTonsOutput");
  const sandBrassOutput = document.getElementById("sandBrassOutput");
  const sandTripsOutput = document.getElementById("sandTripsOutput");
  const whatsappSandBtn = document.getElementById("whatsappSandBtn");

  let latestSandSummary = {
    material: "Sand",
    quantity: "180 CFT"
  };

  function calculateSand() {
    const workType = sandWorkTypeSelect.value;
    const area = Math.max(0, parseFloat(sandAreaInput.value) || 0);

    // Thumb rules for CFT of sand per sq.ft:
    // Plastering (~12-15mm avg): ~0.065 CFT/sq.ft
    // Masonry (9" avg): ~0.18 CFT/sq.ft
    // RCC Concreting (5" slab + beams): ~0.22 CFT/sq.ft
    let factor = 0.18;
    if (workType === "plastering") factor = 0.065;
    if (workType === "concrete") factor = 0.22;

    const totalCft = Math.max(10, Math.ceil(area * factor));
    const brass = (totalCft / 100).toFixed(2);
    const minTons = (totalCft * 0.042).toFixed(1);
    const maxTons = (totalCft * 0.048).toFixed(1);

    let trips = "1 Mini / Tractor Load";
    if (totalCft > 140 && totalCft <= 350) {
      trips = "1 Medium Tipper Load";
    } else if (totalCft > 350) {
      trips = Math.ceil(totalCft / 350) + " Heavy Tipper Loads";
    }

    sandCftOutput.textContent = totalCft.toLocaleString("en-IN") + " CFT";
    sandTonsOutput.textContent = "Approx. " + minTons + " – " + maxTons + " Metric Tons";
    sandBrassOutput.textContent = brass + " Brass";
    sandTripsOutput.textContent = trips;

    latestSandSummary = {
      material: "Sand",
      quantity: totalCft.toLocaleString("en-IN") + " CFT (" + brass + " Brass) for " + workType
    };

    const waText =
      "Hello OM SAI RAM (Shankar Chavan), I need a Sand quote:\n" +
      "- Work Type: " + workType + "\n" +
      "- Area: " + area + " sq.ft\n" +
      "- Estimated Volume: " + totalCft + " CFT (" + brass + " Brass)\n" +
      "Please share today's sand rate and delivery details.";

    whatsappSandBtn.href = "https://wa.me/" + BUSINESS_WA_NUMBER + "?text=" + encodeURIComponent(waText);
  }

  [sandWorkTypeSelect, sandAreaInput].forEach(function (el) {
    if (el) el.addEventListener("input", calculateSand);
    if (el) el.addEventListener("change", calculateSand);
  });

  // Pre-fill Quote Form from Material Cards & Estimator
  const materialSelect = document.getElementById("materialSelect");
  const quantityInput = document.getElementById("quantityInput");
  const contactSection = document.getElementById("contact");

  function jumpToQuote(material, quantity) {
    if (materialSelect && material) {
      materialSelect.value = material;
    }
    if (quantityInput && quantity) {
      quantityInput.value = quantity;
    }
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      const nameField = document.getElementById("customerName");
      if (nameField) {
        setTimeout(function () {
          nameField.focus({ preventScroll: true });
        }, 450);
      }
    }
  }

  document.querySelectorAll(".select-material-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const material = btn.getAttribute("data-material");
      jumpToQuote(material, "");
    });
  });

  const applyBrickBtn = document.getElementById("applyBrickEstimateBtn");
  if (applyBrickBtn) {
    applyBrickBtn.addEventListener("click", function () {
      jumpToQuote(latestBrickSummary.material, latestBrickSummary.quantity);
    });
  }

  const applySandBtn = document.getElementById("applySandEstimateBtn");
  if (applySandBtn) {
    applySandBtn.addEventListener("click", function () {
      jumpToQuote(latestSandSummary.material, latestSandSummary.quantity);
    });
  }

  // Quote Form Validation & WhatsApp Generation
  const quoteForm = document.getElementById("quoteForm");
  const formError = document.getElementById("formError");
  const formConfirmation = document.getElementById("formConfirmation");
  const confirmationText = document.getElementById("confirmationText");
  const directWaLink = document.getElementById("directWaLink");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");

  let lastFormattedOrder = "";

  if (quoteForm) {
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      formError.hidden = true;
      formConfirmation.hidden = true;

      const name = document.getElementById("customerName").value.trim();
      const phone = document.getElementById("customerPhone").value.trim();
      const material = materialSelect.value;
      const quantity = quantityInput.value.trim() || "To be discussed";
      const location = document.getElementById("deliveryLocation").value.trim();
      const notes = document.getElementById("notesInput").value.trim();

      if (!name || !phone || !location) {
        formError.textContent = "Please enter your Name, Phone Number, and Delivery Location in Hyderabad.";
        formError.hidden = false;
        return;
      }

      const cleanDigits = phone.replace(/\D/g, "");
      if (cleanDigits.length < 10) {
        formError.textContent = "Please enter a valid 10-digit mobile number.";
        formError.hidden = false;
        return;
      }

      lastFormattedOrder =
        "Hello OM SAI RAM (Prop. Shankar Chavan),\n" +
        "New Material Quote Request:\n" +
        "• Name: " + name + "\n" +
        "• Phone: " + phone + "\n" +
        "• Material / Service: " + material + "\n" +
        "• Quantity / Loads: " + quantity + "\n" +
        "• Delivery Location: " + location +
        (notes ? "\n• Notes: " + notes : "");

      const waUrl = "https://wa.me/" + BUSINESS_WA_NUMBER + "?text=" + encodeURIComponent(lastFormattedOrder);
      confirmationText.textContent = lastFormattedOrder;
      directWaLink.href = waUrl;
      formConfirmation.hidden = false;
    });
  }

  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener("click", function () {
      if (!lastFormattedOrder) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastFormattedOrder).then(function () {
          copyQuoteBtn.textContent = "Copied!";
          setTimeout(function () {
            copyQuoteBtn.textContent = "Copy Order Text";
          }, 2000);
        });
      }
    });
  }

  // Dynamic Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initial Calculations
  calculateBricks();
  calculateSand();
})();
