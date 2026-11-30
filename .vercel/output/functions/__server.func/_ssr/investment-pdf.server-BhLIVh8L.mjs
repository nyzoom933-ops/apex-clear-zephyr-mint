import { n as StandardFonts, r as rgb, t as PDFDocument } from "../_libs/pdf-lib.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/investment-pdf.server-BhLIVh8L.js
async function buildConfirmationPdf(input) {
	const doc = await PDFDocument.create();
	const font = await doc.embedFont(StandardFonts.Helvetica);
	const bold = await doc.embedFont(StandardFonts.HelveticaBold);
	const blue = rgb(.18, .47, .73);
	const ink = rgb(.15, .15, .15);
	const muted = rgb(.35, .35, .35);
	const line = rgb(.18, .47, .73);
	const band = rgb(.94, .95, .96);
	const pages = [];
	let page = doc.addPage([612, 792]);
	pages.push(page);
	let y = 760;
	const left = 40;
	const width = 532;
	function newPage(withBanner) {
		page = doc.addPage([612, 792]);
		pages.push(page);
		y = 760;
		if (withBanner) banner();
	}
	function need(height) {
		if (y < 42 + height) newPage(true);
	}
	function banner() {
		const title = "CERTIFICATE OF DEPOSIT (CD) CLIENT CONFIRMATION PACKAGE";
		const issuer = input.issuer.toUpperCase();
		page.drawText(issuer, {
			x: left + (width - bold.widthOfTextAtSize(issuer, 9)) / 2,
			y: y - 12,
			size: 9,
			font: bold,
			color: blue
		});
		page.drawText(title, {
			x: left + (width - bold.widthOfTextAtSize(title, 8)) / 2,
			y: y - 24,
			size: 8,
			font: bold,
			color: ink
		});
		y -= 40;
	}
	function heading(value) {
		need(28);
		page.drawText(value, {
			x: left,
			y,
			size: 11,
			font: bold,
			color: ink
		});
		y -= 4;
		page.drawLine({
			start: {
				x: left,
				y
			},
			end: {
				x: 572,
				y
			},
			thickness: 1,
			color: line
		});
		y -= 14;
	}
	function paragraph(value, size = 9) {
		for (const row of linesOf(value, font, size, width)) {
			need(14);
			page.drawText(row, {
				x: left,
				y,
				size,
				font,
				color: ink
			});
			y -= size + 2;
		}
	}
	function bullet(value) {
		linesOf(value, font, 9, 516).forEach((row, index) => {
			need(14);
			page.drawText(index === 0 ? "-" : " ", {
				x: 48,
				y,
				size: 9,
				font,
				color: ink
			});
			page.drawText(row, {
				x: 58,
				y,
				size: 9,
				font,
				color: ink
			});
			y -= 11;
		});
	}
	function gap(amount = 8) {
		y -= amount;
	}
	const brandName = pdfSafe(input.companyName || "Account Holding");
	const brand = brandName.toUpperCase();
	const mark = await embedMark(doc, input.logo);
	if (mark) {
		const box = markBox(mark, 180, 36);
		page.drawImage(mark, {
			x: left,
			y: y - box.height,
			width: box.width,
			height: box.height
		});
		y -= box.height + 10;
	} else {
		page.drawText(brand, {
			x: left + (width - bold.widthOfTextAtSize(brand, 16)) / 2,
			y,
			size: 16,
			font: bold,
			color: blue
		});
		y -= 16;
	}
	banner();
	const boxTop = y;
	const boxHeight = 78;
	page.drawRectangle({
		x: left,
		y: boxTop - boxHeight,
		width: 250,
		height: boxHeight,
		color: band
	});
	page.drawRectangle({
		x: 298,
		y: boxTop - boxHeight,
		width: 274,
		height: boxHeight,
		color: band
	});
	const client = input.clientName.toUpperCase();
	page.drawText("Client name", {
		x: 48,
		y: boxTop - 14,
		size: 8,
		font: bold,
		color: muted
	});
	page.drawText(client, {
		x: 48,
		y: boxTop - 26,
		size: 9,
		font: bold,
		color: ink
	});
	input.address.slice(0, 3).forEach((row, index) => {
		page.drawText(row.toUpperCase(), {
			x: 48,
			y: boxTop - 40 - index * 11,
			size: 8,
			font,
			color: ink
		});
	});
	[
		["Deposit code", input.depositCode],
		["Deposit number", input.depositNumber],
		["Account number", input.accountNumber],
		["Confirmation date", input.confirmationDate],
		["Reference number", input.referenceNumber]
	].forEach(([label, value], index) => {
		const rowY = boxTop - 14 - index * 13;
		page.drawText(label, {
			x: 306,
			y: rowY,
			size: 8,
			font,
			color: muted
		});
		page.drawText(value, {
			x: 430,
			y: rowY,
			size: 8,
			font: bold,
			color: ink
		});
	});
	y = boxTop - boxHeight - 16;
	heading("OFFICIAL CD CONFIRMATION ADVICE");
	paragraph(`This document confirms the establishment of your Certificate of Deposit with ${input.issuer}.`);
	gap(6);
	[
		["Deposit amount", input.amount],
		["Annual percentage yield (APY)", input.finalApy],
		["Interest rate", "FIXED"],
		["Term", input.termMonths ? `${input.termMonths} MONTHS` : input.termLabel],
		["Compounding frequency", "DAILY"],
		["Callable feature", "NON-CALLABLE"],
		["Issue date", input.issueDate],
		["Maturity date", input.maturityDate]
	].forEach(([label, value], index) => {
		need(16);
		if (index % 2 === 0) page.drawRectangle({
			x: left,
			y: y - 4,
			width,
			height: 16,
			color: band
		});
		page.drawText(label, {
			x: 48,
			y,
			size: 9,
			font,
			color: ink
		});
		page.drawText(value || "—", {
			x: 320,
			y,
			size: 9,
			font: bold,
			color: ink
		});
		y -= 16;
	});
	gap(12);
	heading("INTEREST CALCULATION METHODOLOGY");
	paragraph("Interest is calculated on the daily balance. A daily periodic rate is applied to principal each day.");
	bullet("Interest accrues daily based on a 365-day year.");
	bullet("Interest compounds daily.");
	bullet("Interest compounds daily and is included in the stated APY.");
	bullet("The APY is the annualized yield, including the effect of compounding, if funds stay on deposit for the full term.");
	paragraph("No interest is paid if the certificate is closed before funding settlement.");
	gap(8);
	heading("BINDING TERMS AND CONDITIONS");
	paragraph(`This Certificate of Deposit is issued by ${input.issuer} and recorded by ${brandName}. By funding this certificate, you agree to the following provisions.`);
	gap(4);
	paragraph("1. Fixed-term obligation", 10);
	paragraph(`Your funds are committed for the full ${input.termMonths || ""}-month term. A withdrawal before maturity is allowed only under the early-withdrawal terms below.`.replace("  ", " "));
	paragraph("2. Early withdrawal penalty", 10);
	paragraph("If funds are withdrawn before the maturity date:");
	bullet("A penalty of up to 180 days of simple interest may be assessed.");
	bullet("The penalty may reduce earned interest and, if needed, principal.");
	bullet("Partial withdrawals may not be permitted.");
	paragraph("The issuer may waive a penalty in the event of death or legal incapacity.");
	gap(6);
	paragraph("3. Non-callable feature", 10);
	bullet("The issuer may not redeem or end this certificate before maturity.");
	bullet("The contracted yield is fixed for the full term.");
	gap(6);
	paragraph("4. Maturity instructions", 10);
	bullet("Before maturity you can give instructions to renew or to have proceeds returned.");
	bullet("A grace period of 10 calendar days follows maturity.");
	bullet("If no instructions are received, the certificate may renew for a similar term at the rate then offered.");
	gap(6);
	paragraph("5. Interest payment terms", 10);
	bullet("Interest is included in the stated APY.");
	bullet("An early withdrawal can reduce accrued interest.");
	gap(6);
	paragraph("6. Ownership and transfer", 10);
	bullet("This certificate is not transferable without prior written consent.");
	bullet("An ownership change must meet the issuer's legal requirements.");
	gap(6);
	paragraph("7. Limitation of liability", 10);
	paragraph(`${brandName} and the issuer are not liable for losses from market conditions, delays in external payment systems, or unauthorized access caused by a failure to protect your sign-in.`);
	gap(6);
	paragraph("8. Governing law", 10);
	paragraph("This confirmation is governed by applicable federal law.");
	gap(8);
	heading("TRUTH IN SAVINGS DISCLOSURE");
	paragraph("In keeping with federal deposit disclosures:");
	bullet(`The APY of ${input.finalApy} assumes funds remain on deposit for the full term.`);
	bullet("Daily compounding is reflected in the APY.");
	bullet("No maintenance or service fee is charged on this certificate.");
	bullet("An early withdrawal penalty may reduce earnings.");
	paragraph("This disclosure is provided for the certificate described above.");
	gap(6);
	paragraph(`Deposit insurance: ${input.capitalProtection || "Deposits are insured up to the applicable federal limit per depositor, per ownership category."}`);
	gap(14);
	heading("ACCOUNT STATEMENTS");
	paragraph("You will receive periodic account statements, which include:");
	bullet("Opening and current balance.");
	bullet("Interest accrued.");
	bullet("Account activity.");
	gap(8);
	heading("SECURITY");
	paragraph("Protecting your account is a priority. We will never:");
	bullet("Request your password or full sign-in credentials.");
	bullet("Ask you to transfer funds so we can verify your identity.");
	bullet("Ask for sensitive information in an unsolicited message.");
	paragraph("If something looks wrong, contact your advisor through the investor portal.");
	gap(8);
	heading("CLIENT SERVICE");
	paragraph("Client service is available Monday to Friday, 9:00am to 5:00pm.");
	bullet(input.advisorName ? `Advisor: ${input.advisorName}${input.advisorPhone ? `, ${input.advisorPhone}` : ""}.` : "Your advisor's name and phone appear on the investment once assigned.");
	bullet("Messages can also be sent from the investor portal.");
	gap(8);
	heading("MATURITY PROCESS");
	paragraph("Before maturity you will receive a notice with:");
	bullet("Your projected maturity value.");
	bullet("Renewal rate options.");
	bullet("Instructions and deadlines.");
	paragraph("If no instructions arrive during the grace period, the certificate may renew.");
	gap(8);
	heading("FINAL ACKNOWLEDGMENT");
	paragraph(`Thank you for opening this certificate with ${input.issuer}.`);
	paragraph("Your confirmation is stored with your active CD. The figures above are the terms in effect after payment was confirmed.");
	if (input.signerName) {
		gap(8);
		paragraph(`Signed by ${input.signerName}${input.signedOn ? ` on ${input.signedOn}` : ""}.`);
		if (input.signaturePng) {
			const image = await doc.embedPng(input.signaturePng);
			const imageWidth = 160;
			const natural = image.height / image.width * imageWidth;
			if (y - 36 < 36) newPage(true);
			const imageHeight = Math.min(44, natural, Math.max(y - 36, 36));
			page.drawImage(image, {
				x: left,
				y: y - imageHeight,
				width: imageWidth,
				height: imageHeight
			});
		}
	}
	pages.forEach((item, index) => {
		const foot = [brandName, plainAddress(input.companyAddress)].filter(Boolean).join("  ·  ");
		item.drawText(fit(foot, font, 8, 422), {
			x: left,
			y: 28,
			size: 8,
			font,
			color: muted
		});
		item.drawText(`Page ${index + 1} of ${pages.length}`, {
			x: left,
			y: 16,
			size: 8,
			font,
			color: muted
		});
		const mark = "CONFIRMATION";
		item.drawText(mark, {
			x: 572 - bold.widthOfTextAtSize(mark, 9),
			y: 22,
			size: 9,
			font: bold,
			color: blue
		});
	});
	const bytes = await doc.save();
	return Buffer.from(bytes).toString("base64");
}
async function buildInvoicePdf(input) {
	const doc = await PDFDocument.create();
	const font = await doc.embedFont(StandardFonts.Helvetica);
	const bold = await doc.embedFont(StandardFonts.HelveticaBold);
	const page = doc.addPage([612, 792]);
	const blue = rgb(0, .435, .81);
	const ink = rgb(.11, .11, .11);
	const muted = rgb(.35, .35, .35);
	const panel = rgb(.953, .957, .961);
	const rowAlt = rgb(.965, .969, .973);
	const white = rgb(1, 1, 1);
	const hair = rgb(.82, .84, .86);
	const dark = rgb(.13, .15, .17);
	const bill = input.billing;
	const left = 40;
	const width = 532;
	const railX = 386;
	const railW = 186;
	const brandMark = await paintBrandBar(doc, page, bold, blue, left, bill.brand, input.logo);
	page.drawRectangle({
		x: railX,
		y: 588,
		width: railW,
		height: 188,
		color: panel
	});
	let cy = 756;
	page.drawText("CONTACT US", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: ink
	});
	cy -= 16;
	page.drawText("A", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: blue
	});
	for (const row of [ascii(bill.contactName), ...asciiKeep(bill.contactAddress).split("\n").map((line) => line.trim()).filter(Boolean)].slice(0, 4)) {
		page.drawText(fit(row, font, 7.5, 146), {
			x: 414,
			y: cy,
			size: 7.5,
			font,
			color: ink
		});
		cy -= 10;
	}
	page.drawText("T", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: blue
	});
	page.drawText(fit(ascii(bill.phone), font, 7.5, 146), {
		x: 414,
		y: cy,
		size: 7.5,
		font,
		color: ink
	});
	cy -= 16;
	page.drawText("Attention", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: ink
	});
	cy -= 11;
	for (const row of linesOf("Send US dollars only. Foreign currency is returned. Contact your advisor to pay in another currency.", font, 7, 158)) {
		if (cy < 648) break;
		page.drawText(row, {
			x: 400,
			y: cy,
			size: 7,
			font,
			color: muted
		});
		cy -= 9;
	}
	page.drawRectangle({
		x: railX,
		y: 588,
		width: railW,
		height: 52,
		color: dark
	});
	page.drawText("Note", {
		x: 400,
		y: 624,
		size: 7.5,
		font: bold,
		color: white
	});
	linesOf("Payment must come from a bank account in the beneficiary account holder's name.", font, 7, 158).forEach((row, index) => {
		page.drawText(row, {
			x: 400,
			y: 612 - index * 9,
			size: 7,
			font,
			color: white
		});
	});
	let y = brandMark.bottom - 18;
	page.drawText(fit(ascii(input.clientName).toUpperCase(), bold, 9, 320), {
		x: brandMark.x,
		y,
		size: 9,
		font: bold,
		color: ink
	});
	y -= 13;
	for (const row of input.address.map((item) => ascii(item).toUpperCase()).filter(Boolean).slice(0, 4)) {
		page.drawText(fit(row, font, 8, 320), {
			x: brandMark.x,
			y,
			size: 8,
			font,
			color: muted
		});
		y -= 11;
	}
	drawBarcode(page, brandMark.x, y - 28, 220, 22, bill.accountNumber || bill.crn);
	y = 560;
	const title = "PAYMENT INVOICE";
	let titleSize = 14;
	while (titleSize > 9 && bold.widthOfTextAtSize(title, titleSize) > width) titleSize -= .5;
	page.drawText(title, {
		x: left,
		y,
		size: titleSize,
		font: bold,
		color: ink
	});
	y -= 22;
	page.drawText("Billing information", {
		x: left,
		y,
		size: 11,
		font: bold,
		color: ink
	});
	y -= 14;
	for (const row of linesOf("Give these instructions to the bank processing the wire. If you pay online, match every field below.", font, 8.5, width)) {
		page.drawText(row, {
			x: left,
			y,
			size: 8.5,
			font,
			color: muted
		});
		y -= 11;
	}
	y -= 8;
	page.drawRectangle({
		x: left,
		y: y - 4,
		width,
		height: 3,
		color: blue
	});
	y -= 6;
	const rows = [
		["Bank name", ascii(bill.bankName)],
		["Account name", ascii(bill.accountName)],
		["Beneficiary address", ascii(bill.beneficiaryAddress)],
		["Account number", ascii(bill.accountNumber)],
		["Routing number", ascii(bill.routingNumber)],
		["Customer reference", ascii(bill.crn)],
		["Purpose of wire", ascii(bill.purpose)]
	];
	const right = 560;
	const valueMax = 250;
	rows.forEach((row, index) => {
		const top = y;
		page.drawRectangle({
			x: left,
			y: top - 16,
			width,
			height: 22,
			color: index % 2 === 0 ? rowAlt : white
		});
		page.drawText(row[0].toUpperCase(), {
			x: 50,
			y: top - 10,
			size: 7,
			font: bold,
			color: muted
		});
		let size = 9;
		let value = row[1];
		while (size > 6.5 && inkWidth(bold, value, size) > valueMax) size -= .25;
		if (inkWidth(bold, value, size) > valueMax) value = fit(value, bold, size, valueMax);
		page.drawText(value, {
			x: right - inkWidth(bold, value, size),
			y: top - 11,
			size,
			font: bold,
			color: ink
		});
		y -= 22;
	});
	page.drawLine({
		start: {
			x: left,
			y: y + 6
		},
		end: {
			x: 572,
			y: y + 6
		},
		thickness: .6,
		color: hair
	});
	y -= 12;
	const crn = ascii(bill.crn);
	page.drawText("Important", {
		x: left,
		y,
		size: 8,
		font: bold,
		color: ink
	});
	linesOf(`Enter customer reference ${crn} on the wire. Payments without it can be delayed or returned.`, font, 8, 470).forEach((row, index) => {
		page.drawText(row, {
			x: left + (index === 0 ? 58 : 0),
			y,
			size: 8,
			font,
			color: muted
		});
		y -= 11;
	});
	y -= 8;
	page.drawLine({
		start: {
			x: left,
			y
		},
		end: {
			x: 572,
			y
		},
		thickness: 1.2,
		color: ink
	});
	y -= 22;
	page.drawText("Total amount due", {
		x: left,
		y,
		size: 12,
		font: bold,
		color: ink
	});
	const amount = ascii(input.amount);
	page.drawText(amount, {
		x: 572 - bold.widthOfTextAtSize(amount, 16),
		y: y - 1,
		size: 16,
		font: bold,
		color: blue
	});
	y -= 10;
	page.drawLine({
		start: {
			x: left,
			y
		},
		end: {
			x: 572,
			y
		},
		thickness: 1.2,
		color: ink
	});
	const boxTop = y - 18;
	const boxH = 126;
	const leftBox = 520 * .58;
	const rightBox = 218.40000000000003;
	page.drawRectangle({
		x: left,
		y: boxTop - boxH,
		width: leftBox,
		height: boxH,
		color: white,
		borderColor: hair,
		borderWidth: 1
	});
	page.drawRectangle({
		x: 353.59999999999997,
		y: boxTop - boxH,
		width: rightBox,
		height: boxH,
		color: panel
	});
	page.drawText("Useful information", {
		x: 52,
		y: boxTop - 16,
		size: 9,
		font: bold,
		color: ink
	});
	let uy = boxTop - 30;
	for (const row of linesOf("If your bank asks for a trading address or registration details, use the information below.", font, 7.5, 277.59999999999997)) {
		page.drawText(row, {
			x: 52,
			y: uy,
			size: 7.5,
			font,
			color: muted
		});
		uy -= 10;
	}
	uy -= 4;
	page.drawLine({
		start: {
			x: 52,
			y: uy + 6
		},
		end: {
			x: 329.59999999999997,
			y: uy + 6
		},
		thickness: .5,
		color: hair
	});
	page.drawText(fit(ascii(bill.contactName), bold, 7.5, leftBox * .55), {
		x: 52,
		y: uy - 6,
		size: 7.5,
		font: bold,
		color: ink
	});
	asciiKeep(bill.contactAddress).split("\n").map((row) => row.trim()).filter(Boolean).slice(0, 2).forEach((row, index) => page.drawText(fit(row, font, 7, leftBox * .55), {
		x: 52,
		y: uy - 17 - index * 9,
		size: 7,
		font,
		color: ink
	}));
	page.drawText("FDIC CERTIFICATE", {
		x: 214.92799999999997,
		y: uy - 6,
		size: 6.5,
		font: bold,
		color: muted
	});
	page.drawText(fit(ascii(bill.fdic), bold, 11, leftBox * .36), {
		x: 214.92799999999997,
		y: uy - 20,
		size: 11,
		font: bold,
		color: ink
	});
	const assistX = 365.59999999999997;
	page.drawText("Payment assistance", {
		x: assistX,
		y: boxTop - 16,
		size: 9,
		font: bold,
		color: ink
	});
	let py = boxTop - 32;
	for (const row of linesOf("For assistance with your wire transfer, please contact your dedicated account representative.", font, 8, 194.40000000000003)) {
		page.drawText(row, {
			x: assistX,
			y: py,
			size: 8,
			font,
			color: muted
		});
		py -= 11;
	}
	py -= 4;
	page.drawText("Monday to Friday", {
		x: assistX,
		y: py,
		size: 8,
		font: bold,
		color: ink
	});
	py -= 12;
	page.drawText("9:00am to 5:00pm", {
		x: assistX,
		y: py,
		size: 8,
		font,
		color: ink
	});
	py -= 14;
	page.drawText(fit(ascii(bill.phone), bold, 9, 194.40000000000003), {
		x: assistX,
		y: py,
		size: 9,
		font: bold,
		color: blue
	});
	page.drawLine({
		start: {
			x: left,
			y: 42
		},
		end: {
			x: 572,
			y: 42
		},
		thickness: .6,
		color: hair
	});
	const footer = fit(`${ascii(bill.contactName)}  ·  ${asciiKeep(bill.contactAddress).replace(/\n/g, ", ")}`, font, 7, 360);
	page.drawText(footer, {
		x: left,
		y: 26,
		size: 7,
		font,
		color: muted
	});
	const brand = fit(ascii(bill.brand), bold, 8, 150);
	page.drawText(brand, {
		x: 572 - bold.widthOfTextAtSize(brand, 8),
		y: 26,
		size: 8,
		font: bold,
		color: blue
	});
	paintAddress(page, font, muted, left, input.companyAddress);
	const bytes = await doc.save();
	return Buffer.from(bytes).toString("base64");
}
async function buildReceiptPdf(input) {
	const doc = await PDFDocument.create();
	const font = await doc.embedFont(StandardFonts.Helvetica);
	const bold = await doc.embedFont(StandardFonts.HelveticaBold);
	const page = doc.addPage([612, 792]);
	const blue = rgb(0, .435, .81);
	const ink = rgb(.11, .11, .11);
	const muted = rgb(.35, .35, .35);
	const panel = rgb(.953, .957, .961);
	const rowAlt = rgb(.965, .969, .973);
	const white = rgb(1, 1, 1);
	const hair = rgb(.82, .84, .86);
	const dark = rgb(.13, .15, .17);
	const bill = input.billing;
	const left = 40;
	const width = 532;
	const railX = 386;
	const railW = 186;
	const brandMark = await paintBrandBar(doc, page, bold, blue, left, bill.brand, input.logo);
	page.drawRectangle({
		x: railX,
		y: 588,
		width: railW,
		height: 188,
		color: panel
	});
	let cy = 756;
	page.drawText("CONTACT US", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: ink
	});
	cy -= 16;
	page.drawText("A", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: blue
	});
	for (const row of [ascii(bill.contactName), ...asciiKeep(bill.contactAddress).split("\n").map((line) => line.trim()).filter(Boolean)].slice(0, 4)) {
		page.drawText(fit(row, font, 7.5, 146), {
			x: 414,
			y: cy,
			size: 7.5,
			font,
			color: ink
		});
		cy -= 10;
	}
	page.drawText("T", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: blue
	});
	page.drawText(fit(ascii(bill.phone), font, 7.5, 146), {
		x: 414,
		y: cy,
		size: 7.5,
		font,
		color: ink
	});
	cy -= 16;
	page.drawText("Receipt", {
		x: 400,
		y: cy,
		size: 8,
		font: bold,
		color: ink
	});
	cy -= 11;
	for (const row of linesOf("This receipt confirms the payment your advisor approved. This certificate is active.", font, 7, 158)) {
		if (cy < 648) break;
		page.drawText(row, {
			x: 400,
			y: cy,
			size: 7,
			font,
			color: muted
		});
		cy -= 9;
	}
	page.drawRectangle({
		x: railX,
		y: 588,
		width: railW,
		height: 52,
		color: dark
	});
	page.drawText("Approved", {
		x: 400,
		y: 624,
		size: 7.5,
		font: bold,
		color: white
	});
	page.drawText(fit(ascii(input.receivedOn) || "—", bold, 11, 158), {
		x: 400,
		y: 606,
		size: 11,
		font: bold,
		color: white
	});
	let y = brandMark.bottom - 18;
	page.drawText(fit(ascii(input.clientName).toUpperCase(), bold, 9, 320), {
		x: brandMark.x,
		y,
		size: 9,
		font: bold,
		color: ink
	});
	y -= 13;
	for (const row of input.address.map((item) => ascii(item).toUpperCase()).filter(Boolean).slice(0, 4)) {
		page.drawText(fit(row, font, 8, 320), {
			x: brandMark.x,
			y,
			size: 8,
			font,
			color: muted
		});
		y -= 11;
	}
	drawBarcode(page, brandMark.x, y - 28, 220, 22, bill.accountNumber || bill.crn);
	y = 560;
	page.drawText("Payment receipt", {
		x: left,
		y,
		size: 22,
		font: bold,
		color: ink
	});
	y -= 22;
	page.drawText("Certificate", {
		x: left,
		y,
		size: 11,
		font: bold,
		color: ink
	});
	y -= 14;
	for (const row of linesOf("The figures below are the terms in effect after the payment was confirmed.", font, 8.5, width)) {
		page.drawText(row, {
			x: left,
			y,
			size: 8.5,
			font,
			color: muted
		});
		y -= 11;
	}
	y -= 8;
	page.drawRectangle({
		x: left,
		y: y - 4,
		width,
		height: 3,
		color: blue
	});
	y -= 6;
	const rows = [
		["Email", ascii(input.email)],
		["Certificate", ascii(input.term)],
		["Promo APY", ascii(input.promoApy) || "—"],
		["Final APY", ascii(input.finalApy) || "—"],
		["Customer reference", ascii(bill.crn) || "—"],
		["Deposit code", ascii(input.depositCode) || "—"],
		["Account number", ascii(input.accountNumber) || "—"]
	];
	const right = 560;
	const valueMax = 250;
	rows.forEach((row, index) => {
		const top = y;
		page.drawRectangle({
			x: left,
			y: top - 16,
			width,
			height: 22,
			color: index % 2 === 0 ? rowAlt : white
		});
		page.drawText(row[0].toUpperCase(), {
			x: 50,
			y: top - 10,
			size: 7,
			font: bold,
			color: muted
		});
		let size = 9;
		let value = row[1];
		while (size > 6.5 && inkWidth(bold, value, size) > valueMax) size -= .25;
		if (inkWidth(bold, value, size) > valueMax) value = fit(value, bold, size, valueMax);
		page.drawText(value, {
			x: right - inkWidth(bold, value, size),
			y: top - 11,
			size,
			font: bold,
			color: ink
		});
		y -= 22;
	});
	page.drawLine({
		start: {
			x: left,
			y: y + 6
		},
		end: {
			x: 572,
			y: y + 6
		},
		thickness: .6,
		color: hair
	});
	y -= 16;
	page.drawLine({
		start: {
			x: left,
			y
		},
		end: {
			x: 572,
			y
		},
		thickness: 1.2,
		color: ink
	});
	y -= 22;
	page.drawText("Amount received", {
		x: left,
		y,
		size: 12,
		font: bold,
		color: ink
	});
	const amount = ascii(input.amount);
	page.drawText(amount, {
		x: 572 - bold.widthOfTextAtSize(amount, 16),
		y: y - 1,
		size: 16,
		font: bold,
		color: blue
	});
	y -= 10;
	page.drawLine({
		start: {
			x: left,
			y
		},
		end: {
			x: 572,
			y
		},
		thickness: 1.2,
		color: ink
	});
	const boxTop = y - 18;
	const boxH = 108;
	const leftBox = 520 * .58;
	const rightBox = 218.40000000000003;
	page.drawRectangle({
		x: left,
		y: boxTop - boxH,
		width: leftBox,
		height: boxH,
		color: white,
		borderColor: hair,
		borderWidth: 1
	});
	page.drawRectangle({
		x: 353.59999999999997,
		y: boxTop - boxH,
		width: rightBox,
		height: boxH,
		color: panel
	});
	page.drawText("This certificate", {
		x: 52,
		y: boxTop - 16,
		size: 9,
		font: bold,
		color: ink
	});
	let uy = boxTop - 30;
	for (const row of linesOf("The certificate is active. The term, rate, and maturity date are in Active CDs.", font, 7.5, 277.59999999999997)) {
		page.drawText(row, {
			x: 52,
			y: uy,
			size: 7.5,
			font,
			color: muted
		});
		uy -= 10;
	}
	uy -= 4;
	page.drawLine({
		start: {
			x: 52,
			y: uy + 6
		},
		end: {
			x: 329.59999999999997,
			y: uy + 6
		},
		thickness: .5,
		color: hair
	});
	page.drawText(fit(ascii(bill.contactName), bold, 7.5, leftBox * .55), {
		x: 52,
		y: uy - 6,
		size: 7.5,
		font: bold,
		color: ink
	});
	asciiKeep(bill.contactAddress).split("\n").map((row) => row.trim()).filter(Boolean).slice(0, 2).forEach((row, index) => page.drawText(fit(row, font, 7, leftBox * .55), {
		x: 52,
		y: uy - 17 - index * 9,
		size: 7,
		font,
		color: ink
	}));
	page.drawText("FDIC CERTIFICATE", {
		x: 214.92799999999997,
		y: uy - 6,
		size: 6.5,
		font: bold,
		color: muted
	});
	page.drawText(fit(ascii(bill.fdic), bold, 11, leftBox * .36), {
		x: 214.92799999999997,
		y: uy - 20,
		size: 11,
		font: bold,
		color: ink
	});
	const assistX = 365.59999999999997;
	page.drawText("Payment assistance", {
		x: assistX,
		y: boxTop - 16,
		size: 9,
		font: bold,
		color: ink
	});
	let py = boxTop - 32;
	for (const row of linesOf("Questions go to your introducing agent advisor.", font, 8, 194.40000000000003)) {
		page.drawText(row, {
			x: assistX,
			y: py,
			size: 8,
			font,
			color: muted
		});
		py -= 11;
	}
	py -= 4;
	page.drawText("Monday to Friday", {
		x: assistX,
		y: py,
		size: 8,
		font: bold,
		color: ink
	});
	py -= 12;
	page.drawText("9:00am to 5:00pm", {
		x: assistX,
		y: py,
		size: 8,
		font,
		color: ink
	});
	py -= 14;
	page.drawText(fit(ascii(bill.phone), bold, 9, 194.40000000000003), {
		x: assistX,
		y: py,
		size: 9,
		font: bold,
		color: blue
	});
	page.drawLine({
		start: {
			x: left,
			y: 42
		},
		end: {
			x: 572,
			y: 42
		},
		thickness: .6,
		color: hair
	});
	const footer = fit(`${ascii(bill.contactName)}  ·  ${asciiKeep(bill.contactAddress).replace(/\n/g, ", ")}`, font, 7, 360);
	page.drawText(footer, {
		x: left,
		y: 26,
		size: 7,
		font,
		color: muted
	});
	const brand = fit(ascii(bill.brand), bold, 8, 150);
	page.drawText(brand, {
		x: 572 - bold.widthOfTextAtSize(brand, 8),
		y: 26,
		size: 8,
		font: bold,
		color: blue
	});
	paintAddress(page, font, muted, left, input.companyAddress);
	const bytes = await doc.save();
	return Buffer.from(bytes).toString("base64");
}
async function embedMark(doc, logo) {
	const prepared = await logoBytes(logo);
	if (!prepared) return null;
	try {
		return prepared.kind === "jpg" ? await doc.embedJpg(prepared.bytes) : await doc.embedPng(prepared.bytes);
	} catch {
		return null;
	}
}
async function logoBytes(logo) {
	const svg = decodeSvg(logo || "");
	if (svg.includes("<svg")) {
		const { Resvg } = await import("@resvg/resvg-js");
		const png = new Resvg(svg, {
			fitTo: {
				mode: "width",
				value: 640
			},
			font: { loadSystemFonts: false }
		}).render().asPng();
		return {
			kind: "png",
			bytes: Buffer.from(png)
		};
	}
	const match = logo?.match(/^data:image\/(png|jpeg);base64,([a-zA-Z0-9+/=\s]+)$/i);
	if (!match?.[2]) return null;
	return {
		kind: match[1].toLowerCase() === "png" ? "png" : "jpg",
		bytes: Buffer.from(match[2].replace(/\s/g, ""), "base64")
	};
}
function decodeSvg(logo) {
	if (!/^data:image\/svg\+xml/i.test(logo)) return "";
	const comma = logo.indexOf(",");
	if (comma < 0) return "";
	const meta = logo.slice(0, comma);
	const body = logo.slice(comma + 1);
	if (/;base64/i.test(meta)) return Buffer.from(body.replace(/\s/g, ""), "base64").toString("utf8");
	try {
		return decodeURIComponent(body);
	} catch {
		return body;
	}
}
function markBox(image, maxWidth, maxHeight) {
	const scale = Math.min(maxWidth / image.width, maxHeight / image.height);
	return {
		width: image.width * scale,
		height: image.height * scale
	};
}
async function paintBrandBar(doc, page, bold, white, left, brand, logo) {
	const image = await embedMark(doc, logo);
	if (!image) {
		page.drawText(fit(ascii(brand), bold, 13, 300), {
			x: left,
			y: 756,
			size: 13,
			font: bold,
			color: white
		});
		return {
			x: left,
			bottom: 748
		};
	}
	const box = markBox(image, 150, 32);
	const y = 756 - box.height;
	page.drawImage(image, {
		x: left,
		y,
		width: box.width,
		height: box.height
	});
	return {
		x: left,
		bottom: y
	};
}
function paintAddress(page, font, color, left, address) {
	const line = plainAddress(address);
	if (!line) return;
	page.drawText(fit(line, font, 7, 360), {
		x: left,
		y: 14,
		size: 7,
		font,
		color
	});
}
function inkWidth(face, value, size) {
	let total = 0;
	for (const char of value) total += face.widthOfTextAtSize(char, size);
	return total;
}
function ascii(value) {
	return value.replace(/[^\x20-\x7E\n]/g, " ").replace(/[ \t]+/g, " ").trim();
}
function asciiKeep(value) {
	return value.replace(/[^\x20-\x7E\n]/g, " ").replace(/[ \t]+/g, " ").replace(/\n{2,}/g, "\n").trim();
}
function fit(value, face, size, maxWidth) {
	const text = ascii(value);
	if (face.widthOfTextAtSize(text, size) <= maxWidth) return text;
	let next = text;
	while (next.length > 1 && face.widthOfTextAtSize(`${next}...`, size) > maxWidth) next = next.slice(0, -1);
	return `${next.trim()}...`;
}
function drawBarcode(page, x, y, width, height, seed, vertical = false) {
	const digits = (seed.replace(/\D/g, "") || "27471").padEnd(24, "27471");
	const modules = [
		1,
		0,
		1
	];
	for (const char of digits) {
		const n = Number(char);
		modules.push(1, n % 2, 0, 1, n % 3 === 0 ? 1 : 0, 0);
	}
	modules.push(1, 0, 1);
	const unit = (vertical ? height : width) / modules.reduce((sum, bit) => sum + (bit ? 1.6 : 1), 0);
	let cursor = vertical ? y : x;
	modules.forEach((bit) => {
		const span = unit * (bit ? 1.6 : 1);
		if (bit) {
			if (vertical) page.drawRectangle({
				x,
				y: cursor,
				width,
				height: Math.max(.4, span * .72),
				color: rgb(0, 0, 0)
			});
			else page.drawRectangle({
				x: cursor,
				y,
				width: Math.max(.4, span * .72),
				height,
				color: rgb(0, 0, 0)
			});
		}
		cursor += span;
	});
}
function plainAddress(value) {
	return (value || "").replace(/[^\x20-\x7E\n]/g, " ").replace(/\n/g, ", ").replace(/\s+/g, " ").trim();
}
function pdfSafe(value) {
	return value.replace(/[^\x20-\x7E]/g, "").trim() || "Account Holding";
}
function linesOf(value, face, size, maxWidth) {
	const words = value.split(/\s+/).filter(Boolean);
	const lines = [];
	let line = "";
	for (const word of words) {
		const next = line ? `${line} ${word}` : word;
		if (face.widthOfTextAtSize(next, size) > maxWidth && line) {
			lines.push(line);
			line = word;
		} else line = next;
	}
	if (line) lines.push(line);
	return lines;
}
async function buildInvestmentPdf(input) {
	const doc = await PDFDocument.create();
	const font = await doc.embedFont(StandardFonts.Helvetica);
	const bold = await doc.embedFont(StandardFonts.HelveticaBold);
	const page = doc.addPage([612, 792]);
	const ink = rgb(.09, .13, .11);
	const muted = rgb(.35, .38, .36);
	let y = 748;
	const mark = await embedMark(doc, input.logo);
	if (mark) {
		const box = markBox(mark, 160, 36);
		page.drawImage(mark, {
			x: 48,
			y: y - box.height,
			width: box.width,
			height: box.height
		});
		y -= box.height + 16;
	}
	function text(value, size, face, color = ink) {
		page.drawText(value, {
			x: 48,
			y,
			size,
			font: face,
			color
		});
		y -= size + 6;
	}
	function row(label, value) {
		page.drawText(label, {
			x: 48,
			y,
			size: 10,
			font: bold,
			color: muted
		});
		page.drawText(value || "—", {
			x: 220,
			y,
			size: 11,
			font,
			color: ink
		});
		y -= 18;
	}
	text("Certificate of Deposit — Investment terms", 18, bold);
	y -= 6;
	text("This document records the terms the investor confirmed and signed.", 10, font, muted);
	y -= 8;
	text("Certificate overview", 13, bold);
	y -= 4;
	row("Issuer", input.issuer);
	row("Structure", input.structure);
	y -= 6;
	text("Key terms", 13, bold);
	y -= 4;
	row("Investment", input.termLabel);
	row("Amount", input.amount);
	row("Callable feature", "Non-callable");
	row("Promo APY", input.promoApy);
	row("Final APY", input.finalApy);
	row("Minimum investment", input.minimum);
	y -= 6;
	text("Capital protection", 13, bold);
	y -= 2;
	const cover = input.capitalProtection || "100% cover on the first $250,000 per individual or $500,000 per joint account";
	for (const line of wrap(cover, 88)) text(line, 10, font);
	y -= 10;
	text("Investor signature", 13, bold);
	y -= 4;
	row("Name", input.signerName || "—");
	row("Email", input.email);
	row("Signed", input.signedOn || "Not signed yet");
	y -= 4;
	if (input.signaturePng) {
		const image = await doc.embedPng(input.signaturePng);
		const width = 180;
		const height = Math.min(70, image.height / image.width * width);
		page.drawRectangle({
			x: 48,
			y: y - height - 8,
			width: 196,
			height: height + 16,
			borderColor: rgb(.8, .8, .8),
			borderWidth: 1
		});
		page.drawImage(image, {
			x: 56,
			y: y - height,
			width,
			height
		});
	} else text("Signature will appear here after the investor signs.", 10, font, muted);
	const address = plainAddress(input.companyAddress);
	if (address) page.drawText(fit(address, font, 8, 500), {
		x: 48,
		y: 28,
		size: 8,
		font,
		color: muted
	});
	const bytes = await doc.save();
	return Buffer.from(bytes).toString("base64");
}
function wrap(value, width) {
	const words = value.split(/\s+/);
	const lines = [];
	let line = "";
	for (const word of words) {
		const next = line ? `${line} ${word}` : word;
		if (next.length > width) {
			if (line) lines.push(line);
			line = word;
		} else line = next;
	}
	if (line) lines.push(line);
	return lines;
}
//#endregion
export { buildConfirmationPdf, buildInvestmentPdf, buildInvoicePdf, buildReceiptPdf };
