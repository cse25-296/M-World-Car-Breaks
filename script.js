// Update these details before publishing. Add a country code to the WhatsApp number (digits only).
		const BUSINESS = {
			name: "M-World Auto Parts",
			phone: "+267 74 429 920",
			whatsapp: "+267 74 429 920",
			address: "Mogoditshane Block 5, Gaborone, Botswana",
			hours: "08:30 - 17:30 Monday-Sunday"
		};

		// Mazda Demio listings and prices.
		const VEHICLES = [
			{ id: "mazda-demio", name: "Mazda Demio" }
		];

		const PART_TYPES = [
			{ category: "Rear axle", title: "Rear Axle", price: 2500, description: "Rear axle for this model.", image: "img/reaaxle.png" },
			{ category: "Fender", title: "Fender", price: 650, description: "Price is per fender.", image: "img/fender.png" },
			{ category: "Side mirror", title: "Side Mirror", price: 800, description: "Price is per mirror.", image: "img/side mirror.jpeg" },
			{ category: "Bonnet", title: "Bonnet", price: 1400, description: "Bonnet panel for this model.", image: "img/bonnet.png" },
			{ category: "Bumper normal", title: "Bumper (Normal)", price: 1300, description: "Normal front bumper for this model.", image: "img/bumper (normal).png" },
			{ category: "Bumper sport", title: "Bumper (Sport)", price: 1600, description: "Sport front bumper for this model.", image: "img/bumper(sport).png" },
			{ category: "Rear bumper", title: "Rear Bumper", price: 650, description: "Rear bumper for this model.", image: "img/rear bumper.png" },
			{ category: "Headlamp normal", title: "Headlamp (Normal)", price: 1200, description: "Normal headlamp for this model.", image: "img/headlamp(normal).png" },
			{ category: "Headlamp xenon", title: "Headlamp (Xenon)", price: 1300, description: "Xenon headlamp for this model.", image: "img/headlamp(xenon).png" },
			{ category: "Boot complete", title: "Boot Complete", price: 1400, description: "Complete boot for this model.", image: "img/boot complete.png" },
			{ category: "Complete shaft", title: "Complete Shaft", price: 800, description: "Complete shaft for this model.", image: "img/Mazda Demio Complete Shaft.png" },
			{ category: "Brake disc", title: "Brake Disc", price: 200, description: "Brake disc for this model.", image: "img/brake disc.png" },
			{ category: "Sub axle", title: "Sub Axle", price: 400, description: "Sub axle for this model.", image: "img/sub axle.png" },
			{ category: "Window glass", title: "Window Glass", price: 350, description: "Price is per window glass.", image: "img/window class.jpeg" },
			{ category: "Window motor", title: "Window Motor", price: 250, description: "Window motor for this model.", image: "img/window motor.png" },
			{ category: "Main window switch", title: "Window Switch (Main)", price: 500, description: "Main window switch for this model.", image: "img/window switch (main).png" },
			{ category: "Window switch", title: "Window Switch", price: 200, description: "Window switch for this model.", image: "img/window switch.png" },
			{ category: "Coolant bottle", title: "Coolant Bottle", price: 200, description: "Coolant bottle for this model.", image: "img/coolant bottle.png" },
			{ category: "Complete door", title: "Complete Door", price: 1400, description: "Complete door for this model.", image: "img/complete door.png" },
			{ category: "Door shell", title: "Door Shell", price: 700, description: "Door shell for this model.", image: "img/door shell.png" },
			{ category: "Starter", title: "Starter", price: 350, description: "Starter motor for this model.", image: "img/starter.png" },
			{ category: "Alternator", title: "Alternator", price: 600, description: "Alternator for this model.", image: "img/Alternator.png" },
			{ category: "Crank sensor", title: "Crank Sensor", price: 200, description: "Crank sensor for this model.", image: "img/crank sensor.png" },
			{ category: "ABS sensor", title: "ABS Sensor", price: 150, description: "Price is per sensor.", image: "img/ABS sensor.png" },
			{ category: "Cradle", title: "Cradle", price: 700, description: "Cradle for this model.", image: "img/creddle.png" },
			{ category: "Radiator", title: "Radiator", price: 1000, description: "Radiator for this model.", image: "img/radiator.png" },
			{ category: "Front seats", title: "Car Seats (Front)", price: 500, description: "Price is per front seat.", image: "img/car seat (front).png" },
			{ category: "Rear seats", title: "Car Seats (Rear)", price: 600, description: "Rear seat set for this model.", image: "img/car seats (rear).png" },
			{ category: "Radio bracket", title: "Radio Bracket", price: 500, description: "Radio bracket without radio.", image: "img/radio bracket.png" },
			{ category: "Radio bracket with radio", title: "Radio Bracket with Radio", price: 1000, description: "Radio bracket supplied with radio.", image: "img/radio bracket with radio.png" },
			{ category: "Seat belt", title: "Seat Belt", price: 250, description: "Price is per seat belt.", image: "img/seat belt.png" },
			{ category: "AC compressor", title: "AC Compressor", price: 450, description: "AC compressor for this model.", image: "img/AC compressor.png" },
			{ category: "Engine slim", title: "Engine (Slim)", price: 4000, description: "Slim engine for this model.", image: "img/slim Engine.png" },
			{ category: "Engine complete", title: "Engine (Complete)", price: 5500, description: "Complete engine for this model.", image: "img/complete Engine.png" },
			{ category: "Gearbox", title: "Gearbox", price: 4000, description: "Gearbox for this model.", image: "img/gear box.png" },
			{ category: "Door panel", title: "Door Panel", price: 150, description: "Price is per door panel.", image: "img/door panel.png" },
			{ category: "AC controller", title: "AC Controller", price: 450, description: "AC controller for this model.", image: "img/ac controller.png" },
			{ category: "Tyres", title: "Tyres", price: 250, priceLabel: "P250-P300", description: "Price ranges from P250 to P300 per tyre.", image: "img/tyres.png" },
			{ category: "Standard black rim", title: "Standard Black Rim", price: 150, description: "Price is per rim.", image: "img/Standard Black Rim.png" }
		];

		const PARTS = VEHICLES.flatMap((vehicle) => PART_TYPES.map((part) => ({
			id: `${vehicle.id}-${part.category.toLocaleLowerCase().replace(/\s+/g, "-")}`,
			vehicle: vehicle.name,
			category: part.category,
			name: `${vehicle.name} ${part.title}`,
			description: part.description.replace("this model", vehicle.name),
			price: part.price,
			priceLabel: part.priceLabel,
			image: part.image
		})));

		const currency = new Intl.NumberFormat("en-BW", { maximumFractionDigits: 0 });
		const money = (amount) => `P${currency.format(amount)}`;
		const partPrice = (part) => part.priceLabel || money(part.price);
		const safeImage = (image, alt) => `<img src="${image}" alt="${alt}" loading="lazy" decoding="async" onerror="this.closest('.part-image')?.classList.add('image-error'); this.remove()">`;
		const catalogGroups = document.querySelector("#catalog-groups");
		const searchInput = document.querySelector("#search-input");
		const clearSearch = document.querySelector("#clear-search");
		const categoryFilter = document.querySelector("#category-filter");
		const sortSelect = document.querySelector("#sort-select");
		const emptyState = document.querySelector("#empty-state");
		const resultCount = document.querySelector("#results-count");
		const dialog = document.querySelector("#part-dialog");
		const contactDialog = document.querySelector("#contact-dialog");

		function partCategory(part) {
			const text = `${part.category} ${part.name}`.toLocaleLowerCase();
			if (/fender|bonnet|bumper|boot|door|rear glass|window glass|panel/.test(text)) return "Body panels";
			if (/headlamp/.test(text)) return "Lighting";
			if (/gearbox|shaft|axle|cradle/.test(text)) return "Drivetrain";
			if (/engine|crank sensor|starter|alternator|ac compressor/.test(text)) return "Engine";
			if (/tyre|rim/.test(text)) return "Wheels";
			if (/seat|seat belt|radio bracket/.test(text)) return "Interior";
			if (/abs|sensor|motor|switch|controller|radio/.test(text)) return "Electrical";
			if (/radiator|coolant/.test(text)) return "Cooling";
			if (/brake/.test(text)) return "Brakes";
			if (/mirror/.test(text)) return "Exterior";
			return "Other";
		}

		PARTS.forEach((part) => { part.categoryGroup = partCategory(part); });

		catalogGroups.innerHTML = VEHICLES.map((vehicle) => `
			<section class="vehicle-section" id="${vehicle.id}" aria-labelledby="heading-${vehicle.id}">
				<div class="model-heading"><h3 id="heading-${vehicle.id}">${vehicle.name}</h3><span data-model-count="${vehicle.id}"></span></div>
				<div class="parts-grid" data-model-grid="${vehicle.id}"></div>
			</section>`).join("");

		function renderPart(part) {
			return `<article class="part-card" data-part-id="${part.id}">
				<div class="part-image">${safeImage(part.image, `${part.name} part photo`)}</div>
				<div class="part-info"><span class="part-model">${part.vehicle} · ${part.category}</span><h4>${part.name}</h4><p>${part.description}</p>
					<div class="part-bottom"><span class="part-price">${partPrice(part)}</span><button class="button button--outline" type="button" data-view-part="${part.id}">View part</button></div>
				</div>
			</article>`;
		}

		function filterParts(query = "") {
			const normalized = query.trim().toLocaleLowerCase();
			const terms = normalized.split(/\s+/).filter(Boolean);
			const category = categoryFilter.value;
			const sort = sortSelect.value;
			let visibleTotal = 0;
			VEHICLES.forEach((vehicle) => {
				let matches = PARTS.filter((part) => {
					const searchable = `${part.name} ${part.vehicle} ${part.category} ${part.description}`.toLocaleLowerCase();
					return part.vehicle === vehicle.name &&
						terms.every((term) => searchable.includes(term)) &&
						(!category || part.categoryGroup === category);
				});
				if (sort === "price-low") matches = [...matches].sort((a, b) => a.price - b.price);
				if (sort === "price-high") matches = [...matches].sort((a, b) => b.price - a.price);
				if (sort === "name") matches = [...matches].sort((a, b) => a.category.localeCompare(b.category));
				const section = document.querySelector(`#${vehicle.id}`);
				const grid = document.querySelector(`[data-model-grid="${vehicle.id}"]`);
				section.hidden = matches.length === 0;
				grid.innerHTML = matches.map(renderPart).join("");
				document.querySelector(`[data-model-count="${vehicle.id}"]`).textContent = `${matches.length} ${matches.length === 1 ? "part" : "parts"}`;
				visibleTotal += matches.length;
			});
			const hasFilters = normalized || category || sort !== "featured";
			resultCount.textContent = hasFilters
				? `${visibleTotal} matching ${visibleTotal === 1 ? "part" : "parts"}`
				: `${PARTS.length} available parts for ${VEHICLES.length} ${VEHICLES.length === 1 ? "vehicle" : "vehicles"}`;
			clearSearch.classList.toggle("is-visible", Boolean(normalized || category || sort !== "featured"));
			emptyState.classList.toggle("is-visible", visibleTotal === 0);
		}

		function setBusinessDetails() {
			document.querySelector("#business-name").textContent = BUSINESS.name;
			document.querySelector("#business-address").textContent = BUSINESS.address;
			document.querySelector("#location-dialog-address").textContent = BUSINESS.address;
			document.querySelector("#business-hours").textContent = BUSINESS.hours;
			document.querySelector("#business-phone").textContent = BUSINESS.phone;
			document.querySelector("#dialog-business-phone").textContent = BUSINESS.phone;
			document.querySelector("#dialog-business-whatsapp").textContent = BUSINESS.whatsapp;
			document.querySelector("#year").textContent = new Date().getFullYear();
			const digits = BUSINESS.whatsapp.replace(/\D/g, "");
			const whatsappButton = document.querySelector("#whatsapp-button");
			const dialogWhatsappButton = document.querySelector("#dialog-whatsapp-button");
			const mobileWhatsapp = document.querySelector(".mobile-whatsapp");
			if (digits.length >= 8) {
				const generalMessage = "Hello M-World Auto Parts, I would like to enquire about a used car part.";
				whatsappButton.href = `https://wa.me/${digits}?text=${encodeURIComponent(generalMessage)}`;
				whatsappButton.target = "_blank";
				whatsappButton.rel = "noopener noreferrer";
				dialogWhatsappButton.href = `https://wa.me/${digits}?text=${encodeURIComponent(generalMessage)}`;
				dialogWhatsappButton.target = "_blank";
				dialogWhatsappButton.rel = "noopener noreferrer";
				mobileWhatsapp.href = `https://wa.me/${digits}?text=${encodeURIComponent(generalMessage)}`;
			}
			const phoneDigits = BUSINESS.phone.replace(/\D/g, "");
			const phoneButton = document.querySelector("#phone-button");
			const dialogPhoneButton = document.querySelector("#dialog-phone-button");
			if (phoneDigits.length >= 8) {
				const phoneLink = `tel:${BUSINESS.phone.replace(/[^+\d]/g, "")}`;
				phoneButton.href = phoneLink;
				dialogPhoneButton.href = phoneLink;
			}
		}

		function openPart(id) {
			const part = PARTS.find((item) => item.id === id);
			if (!part) return;
			document.querySelector("#dialog-image").src = part.image;
			document.querySelector("#dialog-image").alt = `${part.name} part photo`;
			document.querySelector("#dialog-title").textContent = part.name;
			document.querySelector("#dialog-description").textContent = part.description;
			document.querySelector("#dialog-vehicle").textContent = `Vehicle: ${part.vehicle}`;
			document.querySelector("#dialog-price").textContent = partPrice(part);
			const whatsappDigits = BUSINESS.whatsapp.replace(/\D/g, "");
			const partMessage = `Hello M-World Auto Parts, I am interested in the ${part.name}. Is it available?`;
			document.querySelector("#dialog-whatsapp-button").href =
				`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(partMessage)}`;
			document.querySelector("#dialog-contact").onclick = (event) => {
				event.preventDefault();
				dialog.close();
				contactDialog.showModal();
			};
			dialog.showModal();
		}

		document.querySelector("#search-form").addEventListener("submit", (event) => {
			event.preventDefault();
			filterParts(searchInput.value);
			document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
		});
		searchInput.addEventListener("input", () => filterParts(searchInput.value));
		categoryFilter.addEventListener("change", () => filterParts(searchInput.value));
		sortSelect.addEventListener("change", () => filterParts(searchInput.value));
		clearSearch.addEventListener("click", () => {
			searchInput.value = "";
			categoryFilter.value = "";
			sortSelect.value = "featured";
			filterParts();
			searchInput.focus();
		});
		catalogGroups.addEventListener("click", (event) => {
			const button = event.target.closest("[data-view-part]");
			if (button) openPart(button.dataset.viewPart);
		});
		dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());
		dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
		document.querySelectorAll("#nav-contact, #nav-contact-link").forEach((button) => button.addEventListener("click", () => contactDialog.showModal()));
		contactDialog.querySelector(".modal-close").addEventListener("click", () => contactDialog.close());
		contactDialog.addEventListener("click", (event) => { if (event.target === contactDialog) contactDialog.close(); });
		const locationDialog = document.querySelector("#location-dialog");
		document.querySelector("#nav-location").addEventListener("click", () => locationDialog.showModal());
		locationDialog.querySelector(".modal-close").addEventListener("click", () => locationDialog.close());
		locationDialog.addEventListener("click", (event) => { if (event.target === locationDialog) locationDialog.close(); });
		const installButton = document.querySelector("#install-app");
		const installDialog = document.querySelector("#install-dialog");
		const installInstructions = document.querySelector("#install-instructions");
		let deferredInstallPrompt = null;
		const isInstalled = () =>
			window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
		installButton.hidden = isInstalled();

		window.addEventListener("beforeinstallprompt", (event) => {
			event.preventDefault();
			deferredInstallPrompt = event;
			installButton.hidden = false;
		});
		window.addEventListener("appinstalled", () => {
			deferredInstallPrompt = null;
			installButton.hidden = true;
		});
		installButton.addEventListener("click", async () => {
			if (deferredInstallPrompt) {
				const prompt = deferredInstallPrompt;
				deferredInstallPrompt = null;
				await prompt.prompt();
				const choice = await prompt.userChoice;
				if (choice.outcome === "accepted") {
					installButton.hidden = true;
					return;
				}
			}
			const userAgent = navigator.userAgent;
			if (/iphone|ipad|ipod/i.test(userAgent)) {
				installInstructions.textContent = "In Safari, tap the Share button, then choose Add to Home Screen.";
			} else if (/android/i.test(userAgent)) {
				installInstructions.textContent = "Open your browser menu, then choose Install app or Add to Home screen.";
			} else {
				installInstructions.textContent = "Use your browser's Install app option in the address bar or browser menu.";
			}
			installDialog.showModal();
		});
		installDialog.querySelector(".modal-close").addEventListener("click", () => installDialog.close());
		installDialog.addEventListener("click", (event) => { if (event.target === installDialog) installDialog.close(); });
		setBusinessDetails();
		filterParts();
		const heroVideo = document.querySelector(".hero-video");
		if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			heroVideo.pause();
			heroVideo.removeAttribute("autoplay");
		}