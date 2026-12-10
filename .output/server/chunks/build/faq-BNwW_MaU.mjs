import { N as Navbar_default, F as FooterSection_default } from './FooterSection-CM7RvXf8.mjs';
import { N as NuxtLink } from './nuxt-link-BmtLLl28.mjs';
import { a as useLanguage, u as useWisataApi, b as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './useTheme-BxIF_9kW.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { useRouter } from 'vue-router';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderStyle } from 'vue/server-renderer';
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

// app/pages/faq.vue?vue&type=script&setup=true&lang.ts
var faq_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "faq",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const { t, locale } = useLanguage();
		useWisataApi();
		const openIndex = ref(0);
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
		const defaultFaqItemsId = computed(() => [
			{
				q: "Apakah paket wisata yang sudah dibeli bisa di-refund (pengembalian dana)?",
				a: "Tidak. Seluruh paket wisata atau tiket yang sudah dibeli dan dibayar tidak dapat dilakukan pengembalian dana (No Refund)."
			},
			{
				q: "Bagaimana jika saya ingin mengubah tanggal keberangkatan (Reschedule)?",
				a: `Perubahan tanggal keberangkatan masih dapat dilakukan dengan mengirimkan konfirmasi melalui email ke ${officialEmail.value} beserta kode booking, nama pemesan, dan tanggal baru yang diinginkan (disarankan maksimal H-2 sebelum keberangkatan).`
			},
			{
				q: "Bagaimana cara melakukan pemesanan paket tour di website ini?",
				a: "Pilih paket wisata yang diinginkan di halaman utama, klik Pesan Sekarang, isi jumlah peserta dan tanggal keberangkatan beserta data kontak yang valid, lalu selesaikan pembayaran melalui metode pembayaran yang tersedia."
			},
			{
				q: "Apakah tour ini bersifat private atau digabung dengan peserta lain?",
				a: "Untuk paket Private Tour, kendaraan dan driver selama di Nusa Penida bersifat privat dan tidak digabung dengan grup peserta lain."
			},
			{
				q: "Di mana titik kumpul (meeting point) keberangkatan ke Nusa Penida?",
				a: "Titik kumpul keberangkatan fast boat berada di Pelabuhan Sanur, Bali. Detail jam check-in dan lokasi dermaga akan tercantum pada e-tiket setelah pembayaran terkonfirmasi."
			},
			{
				q: "Bagaimana cara mengecek status pemesanan atau e-tiket saya?",
				a: "Anda dapat menekan tombol \"Cek Booking\" di menu navigasi atas lalu memasukkan kode booking serta email atau 4 digit terakhir no. HP Anda untuk melihat status pembayaran dan detail perjalanan."
			}
		]);
		const defaultFaqItemsEn = computed(() => [
			{
				q: "Can a purchased tour package be refunded?",
				a: "No. All purchased and paid tour packages or tickets are strictly non-refundable (No Refund)."
			},
			{
				q: "What if I want to reschedule my departure date?",
				a: `You can still reschedule your trip date by sending a confirmation email to ${officialEmail.value} along with your booking code, full name, and preferred new date (recommended at least 2 days before departure).`
			},
			{
				q: "How do I book a tour package on this website?",
				a: "Select your preferred tour package on the homepage, click Book Trip, enter the number of participants, trip date, and valid contact details, then complete payment using the available payment gateway."
			},
			{
				q: "Is the tour private or shared with other groups?",
				a: "For Private Tour packages, your car and driver-guide in Nusa Penida are completely private and not combined with other groups."
			},
			{
				q: "Where is the meeting point for departure to Nusa Penida?",
				a: "The fast boat departure meeting point is at Sanur Harbour, Bali. Exact check-in time and pier details are provided on your e-ticket once payment is confirmed."
			},
			{
				q: "How can I check my booking status or e-ticket?",
				a: "Click the \"Check Booking\" button in the top navigation bar, then enter your booking code along with your email or the last 4 digits of your phone number to view your payment status and e-ticket."
			}
		]);
		const faqItems = computed(() => {
			const raw = locale.value === "en" ? companyInfo.value?.faqItemsEn : companyInfo.value?.faqItems;
			if (typeof raw === "string" && raw.trim()) try {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			} catch {}
			return locale.value === "en" ? defaultFaqItemsEn.value : defaultFaqItemsId.value;
		});
		useHead(() => ({
			title: `FAQ - ${brandName.value}`,
			meta: [{
				name: "description",
				content: `Frequently Asked Questions (FAQ) - ${brandName.value}`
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
			_push(`<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 ml-3"><span>${ssrInterpolate(unref(t)("extra.faqBadge"))}</span></div><h1 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">${ssrInterpolate(unref(t)("extra.faqTitle"))}</h1><p class="mt-2 text-sm text-slate-600 dark:text-slate-400">${ssrInterpolate(unref(t)("extra.faqSubtitle"))} ${ssrInterpolate(brandName.value)}. </p></div><div class="space-y-3"><!--[-->`);
			ssrRenderList$2(faqItems.value, (item, idx) => {
				_push(`<div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"><button type="button" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"><span class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">${ssrInterpolate(item.q)}</span><span class="text-teal-600 dark:text-teal-400 font-bold text-lg shrink-0">${ssrInterpolate(openIndex.value === idx ? "−" : "+")}</span></button><div class="px-6 pb-5 pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 whitespace-pre-line" style="${ssrRenderStyle(openIndex.value === idx ? null : { display: "none" })}">${ssrInterpolate(item.a)}</div></div>`);
			});
			_push(`<!--]--></div><div class="mt-10 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"><div><h3 class="text-base font-bold text-slate-900 dark:text-white">${ssrInterpolate(unref(t)("extra.moreQuestionsTitle"))}</h3><p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">${ssrInterpolate(unref(t)("extra.moreQuestionsDesc"))} <a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="text-teal-600 dark:text-teal-400 font-semibold hover:underline">${ssrInterpolate(officialEmail.value)}</a> ${ssrInterpolate(unref(t)("extra.orOfficialWa"))}</p></div><a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold transition-colors shrink-0">${ssrInterpolate(unref(t)("extra.contactViaEmail"))}</a></div></main>`);
			_push(ssrRenderComponent(_component_FooterSection, { company: companyInfo.value }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/faq.vue
var _sfc_setup = faq_vue_vue_type_script_setup_true_lang_default.setup;
faq_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/faq.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var faq_default = faq_vue_vue_type_script_setup_true_lang_default;

export { faq_default as default };
//# sourceMappingURL=faq-BNwW_MaU.mjs.map
