import { N as Navbar_default, F as FooterSection_default } from './FooterSection-CzlPIFf6.mjs';
import { N as NuxtLink } from './nuxt-link-BZR9fs_n.mjs';
import { u as useWisataApi, a as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './useTheme-DEHf1uIX.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, useSSRContext } from 'vue';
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
import './useLanguage-CoSwGzMA.mjs';
import 'nostics/formatters/ansi';
import 'unhead/utils';
import 'axios';

// app/pages/faq.vue?vue&type=script&setup=true&lang.ts
var faq_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "faq",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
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
		const defaultFaqItems = computed(() => [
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
		const faqItems = computed(() => {
			const raw = companyInfo.value?.faqItems;
			if (typeof raw === "string" && raw.trim()) try {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			} catch {}
			return defaultFaqItems.value;
		});
		useHead(() => ({
			title: `FAQ - ${brandName.value}`,
			meta: [{
				name: "description",
				content: `Pertanyaan yang sering diajukan (FAQ) seputar pemesanan paket wisata Nusa Penida, kebijakan no refund, dan cara reschedule di ${brandName.value}.`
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
					if (_push) _push(`<span${_scopeId}>←</span><span${_scopeId}>Kembali ke Beranda</span>`);
					else return [createVNode("span", null, "←"), createVNode("span", null, "Kembali ke Beranda")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 ml-3"><span>❓ Bantuan &amp; Informasi</span></div><h1 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white"> Frequently Asked Questions (FAQ) </h1><p class="mt-2 text-sm text-slate-600 dark:text-slate-400"> Pertanyaan yang paling sering diajukan seputar pemesanan paket wisata &amp; kebijakan di ${ssrInterpolate(brandName.value)}. </p></div><div class="space-y-3"><!--[-->`);
			ssrRenderList$2(faqItems.value, (item, idx) => {
				_push(`<div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"><button type="button" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"><span class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">${ssrInterpolate(item.q)}</span><span class="text-teal-600 dark:text-teal-400 font-bold text-lg shrink-0">${ssrInterpolate(openIndex.value === idx ? "−" : "+")}</span></button><div class="px-6 pb-5 pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 whitespace-pre-line" style="${ssrRenderStyle(openIndex.value === idx ? null : { display: "none" })}">${ssrInterpolate(item.a)}</div></div>`);
			});
			_push(`<!--]--></div><div class="mt-10 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"><div><h3 class="text-base font-bold text-slate-900 dark:text-white">Masih ada pertanyaan lain?</h3><p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1"> Hubungi tim kami melalui email <a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="text-teal-600 dark:text-teal-400 font-semibold hover:underline">${ssrInterpolate(officialEmail.value)}</a> atau WhatsApp resmi kami. </p></div><a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold transition-colors shrink-0"> Hubungi via Email </a></div></main>`);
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
//# sourceMappingURL=faq-BWxr3DcB.mjs.map
