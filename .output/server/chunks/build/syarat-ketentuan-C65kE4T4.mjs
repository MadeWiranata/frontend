import { N as Navbar_default, F as FooterSection_default } from './FooterSection-CM7RvXf8.mjs';
import { N as NuxtLink } from './nuxt-link-BmtLLl28.mjs';
import { a as useLanguage, u as useWisataApi, b as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './useTheme-BxIF_9kW.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { useRouter } from 'vue-router';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import './_virtual_public-BP4r-XaF.mjs';
import '../routes/renderer.mjs';
import '../_/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'nostics';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'nostics/formatters/ansi';
import 'unhead/utils';
import 'axios';

// app/pages/syarat-ketentuan.vue?vue&type=script&setup=true&lang.ts
var syarat_ketentuan_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "syarat-ketentuan",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const { t, locale } = useLanguage();
		useWisataApi();
		const companyInfo = ref({
			companyName: "Trip Nusapenida Explore",
			brandName: "Trip Nusapenida Explore",
			email: "info@tripnusapenidaexplore.my.id",
			phone: "+62 823-4207-8184",
			whatsapp: "+62 823-4207-8184",
			logoUrl: "/logo-trip.png"
		});
		const brandName = computed(() => companyInfo.value?.brandName || companyInfo.value?.companyName || "Trip Nusapenida Explore");
		const officialEmail = computed(() => companyInfo.value?.email || "info@tripnusapenidaexplore.my.id");
		const defaultSectionsId = computed(() => [
			{
				title: "1. Ketentuan Umum Pemesanan",
				content: `Dengan melakukan pemesanan paket tour atau layanan perjalanan di ${brandName.value}, pelanggan dianggap telah membaca, memahami, dan menyetujui seluruh Syarat & Ketentuan serta Kebijakan Pengembalian Dana (Refund Policy) yang berlaku.\nPelanggan wajib mengisi data pemesan dengan benar (nama lengkap sesuai identitas, nomor WhatsApp aktif, dan alamat email yang valid).`
			},
			{
				title: "2. Pembayaran & Konfirmasi",
				content: "Pembayaran dilakukan secara online melalui metode pembayaran resmi yang tersedia di sistem checkout. Pemesanan dianggap sah dan slot perjalanan dikunci setelah pembayaran berstatus Lunas / Terbayar."
			},
			{
				title: "3. Kebijakan Pengembalian Dana & Perubahan Jadwal",
				content: `Seluruh paket wisata yang sudah dibeli dan dibayar tidak dapat dilakukan pengembalian dana (No Refund). Perubahan tanggal keberangkatan (Reschedule) masih dapat dilakukan dengan melakukan konfirmasi melalui email ke ${officialEmail.value}.`
			},
			{
				title: "4. Jadwal Keberangkatan & Kedatangan",
				content: "Peserta diharapkan tiba di titik kumpul (Dermaga Sanur / lokasi yang ditentukan) minimal 30–45 menit sebelum waktu keberangkatan untuk proses check-in tiket fast boat dan membawa identitas resmi serta kode booking."
			},
			{
				title: "5. Kondisi Cuaca & Keadaan Kahar (Force Majeure)",
				content: `Demi keselamatan peserta, ${brandName.value} berhak menyesuaikan rute atau menjadwalkan ulang keberangkatan apabila terjadi cuaca ekstrem atau penutupan pelabuhan resmi oleh otoritas syahbandar tanpa biaya tambahan.`
			}
		]);
		const defaultSectionsEn = computed(() => [
			{
				title: "1. General Booking Terms",
				content: `By booking a tour package or travel service through ${brandName.value}, customers acknowledge that they have read, understood, and agreed to all Terms & Conditions and the Refund Policy.\nCustomers must provide accurate booking details (full name matching ID/Passport, active WhatsApp number, and valid email address).`
			},
			{
				title: "2. Payment & Confirmation",
				content: "Payments are processed online through the official payment methods available at checkout. A reservation is confirmed and seats are locked once payment status is verified as Paid."
			},
			{
				title: "3. Refund & Rescheduling Policy",
				content: `All purchased and paid tour packages are strictly non-refundable (No Refund). Departure date rescheduling is still permitted by sending a confirmation email to ${officialEmail.value}.`
			},
			{
				title: "4. Departure Schedule & Check-in",
				content: "Participants are advised to arrive at the meeting point (Sanur Harbour / designated location) at least 30–45 minutes prior to departure for fast boat check-in, bringing a valid ID/Passport and booking code."
			},
			{
				title: "5. Weather Conditions & Force Majeure",
				content: `For passenger safety, ${brandName.value} reserves the right to adjust itineraries or reschedule departures in the event of severe weather or official harbour closure by port authorities at no additional cost.`
			}
		]);
		const termsSections = computed(() => {
			const raw = locale.value === "en" ? companyInfo.value?.termsContentEn : companyInfo.value?.termsContent;
			if (typeof raw === "string" && raw.trim()) try {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			} catch {}
			return locale.value === "en" ? defaultSectionsEn.value : defaultSectionsId.value;
		});
		const splitParagraphs = (text) => {
			if (!text) return [];
			return text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
		};
		useHead(() => ({
			title: `${t("extra.termsTitle")} - ${brandName.value}`,
			meta: [{
				name: "description",
				content: `${t("extra.termsTitle")} - ${brandName.value}`
			}]
		}));
		const goToHomeBookingCheck = () => {
			router.push("/");
		};
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Navbar = Navbar_default;
			const _component_NuxtLink = NuxtLink;
			const _component_FooterSection = FooterSection_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_Navbar, {
				"company-name": companyInfo.value.brandName,
				"logo-url": companyInfo.value.logoUrl,
				company: companyInfo.value,
				onOpenCheckBooking: goToHomeBookingCheck
			}, null, _parent));
			_push(`<main class="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"><div class="mb-8">`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "inline-flex items-center gap-2 text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline mb-4"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span${_scopeId}>←</span><span${_scopeId}>${ssrInterpolate(unref(t)("extra.backHome"))}</span>`);
					else return [createVNode("span", null, "←"), createVNode("span", null, toDisplayString(unref(t)("extra.backHome")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 ml-3"><span>${ssrInterpolate(unref(t)("extra.termsBadge"))}</span></div><h1 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">${ssrInterpolate(unref(t)("extra.termsTitle"))}</h1><p class="mt-2 text-sm text-slate-600 dark:text-slate-400">${ssrInterpolate(unref(t)("extra.termsSubtitle"))} ${ssrInterpolate(brandName.value)}. </p></div><div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300"><!--[-->`);
			ssrRenderList$2(termsSections.value, (sec, idx) => {
				_push(`<section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">${ssrInterpolate(sec.title)}</h2><!--[-->`);
				ssrRenderList$2(splitParagraphs(sec.content), (para, pIdx) => {
					_push(`<p class="whitespace-pre-line">${ssrInterpolate(para)}</p>`);
				});
				_push(`<!--]--></section>`);
			});
			_push(`<!--]--><section class="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2"><h2 class="text-base font-bold text-slate-900 dark:text-white">${ssrInterpolate(unref(t)("extra.officialContactTitle"))}</h2><p>${ssrInterpolate(unref(t)("extra.officialContactDesc"))}</p><ul class="list-disc pl-5 space-y-1"><li>Email: <a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="text-teal-600 dark:text-teal-400 font-semibold hover:underline">${ssrInterpolate(officialEmail.value)}</a></li><li>WhatsApp / Phone: ${ssrInterpolate(companyInfo.value.whatsapp || companyInfo.value.phone || "+62 823-4207-8184")}</li></ul></section></div></main>`);
			_push(ssrRenderComponent(_component_FooterSection, { company: companyInfo.value }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/syarat-ketentuan.vue
var _sfc_setup = syarat_ketentuan_vue_vue_type_script_setup_true_lang_default.setup;
syarat_ketentuan_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/syarat-ketentuan.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var syarat_ketentuan_default = syarat_ketentuan_vue_vue_type_script_setup_true_lang_default;

export { syarat_ketentuan_default as default };
//# sourceMappingURL=syarat-ketentuan-C65kE4T4.mjs.map
