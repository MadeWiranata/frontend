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

// app/pages/refund-policy.vue?vue&type=script&setup=true&lang.ts
var refund_policy_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "refund-policy",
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
		const refundHighlightText = computed(() => {
			if (locale.value === "en") {
				const customEn = companyInfo.value?.refundHighlightEn;
				if (typeof customEn === "string" && customEn.trim()) return customEn.trim();
				return `All tour packages, excursions, and fast boat tickets purchased and paid through ${brandName.value} are strictly non-cancellable and non-refundable (No Refund) for any reason once payment is confirmed.`;
			}
			const custom = companyInfo.value?.refundHighlight;
			if (typeof custom === "string" && custom.trim()) return custom.trim();
			return `Seluruh paket wisata, layanan tour, maupun tiket fast boat yang telah dibeli dan dibayar di ${brandName.value} bersifat tidak dapat dibatalkan dan tidak dapat dilakukan pengembalian dana (No Refund) dengan alasan apa pun setelah pembayaran terkonfirmasi.`;
		});
		const defaultRefundSectionsId = computed(() => [
			{
				title: "Kebijakan Perubahan Tanggal (Reschedule)",
				content: `Meskipun tidak ada pengembalian dana, pelanggan masih dapat melakukan perubahan tanggal keberangkatan (Reschedule) dengan melakukan konfirmasi resmi ke email ${officialEmail.value} dengan menyertakan Kode Booking, Nama Pemesan, tanggal keberangkatan awal, dan tanggal baru yang diinginkan (disarankan maksimal H-2 sebelum keberangkatan).`
			},
			{
				title: "Kondisi Tidak Hadir (No-Show)",
				content: `Apabila peserta tidak hadir pada tanggal dan jam keberangkatan tanpa konfirmasi perubahan tanggal sebelumnya ke email ${officialEmail.value}, maka tiket/paket dianggap hangus dan tidak dapat di-refund maupun dijadwalkan ulang.`
			},
			{
				title: "Penutupan Pelabuhan / Cuaca Ekstrem",
				content: "Apabila penyeberangan Sanur–Nusa Penida dibatalkan secara resmi oleh otoritas pelabuhan/syahbandar karena cuaca buruk, peserta dapat menjadwalkan ulang tanggal keberangkatan bersama tim kami tanpa biaya tambahan."
			}
		]);
		const defaultRefundSectionsEn = computed(() => [
			{
				title: "Departure Date Rescheduling Policy",
				content: `Although refunds are not available, customers may still request a departure date change (Reschedule) by sending an official confirmation email to ${officialEmail.value} including your Booking Code, Full Name, original trip date, and preferred new date (recommended at least 2 days prior to departure).`
			},
			{
				title: "No-Show Policy",
				content: `If participants fail to appear on the scheduled departure date and time without prior reschedule confirmation via ${officialEmail.value}, the booking will be forfeited and is neither refundable nor eligible for rescheduling.`
			},
			{
				title: "Harbour Closure / Extreme Weather",
				content: "If Sanur–Nusa Penida crossings are officially cancelled by port authorities due to severe weather, guests may reschedule their trip date with our team at no extra charge."
			}
		]);
		const refundSections = computed(() => {
			const raw = locale.value === "en" ? companyInfo.value?.refundPolicyContentEn : companyInfo.value?.refundPolicyContent;
			if (typeof raw === "string" && raw.trim()) try {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			} catch {}
			return locale.value === "en" ? defaultRefundSectionsEn.value : defaultRefundSectionsId.value;
		});
		const splitParagraphs = (text) => {
			if (!text) return [];
			return text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
		};
		useHead(() => ({
			title: `${t("extra.refundTitle")} - ${brandName.value}`,
			meta: [{
				name: "description",
				content: `${t("extra.refundTitle")} - ${brandName.value}`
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
			_push(`<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold uppercase tracking-wider mb-3 ml-3"><span>${ssrInterpolate(unref(t)("extra.refundBadge"))}</span></div><h1 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">${ssrInterpolate(unref(t)("extra.refundTitle"))}</h1><p class="mt-2 text-sm text-slate-600 dark:text-slate-400">${ssrInterpolate(unref(t)("extra.refundSubtitle"))} ${ssrInterpolate(brandName.value)}. </p></div><div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300"><div class="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60"><h2 class="text-base font-extrabold text-rose-800 dark:text-rose-300 mb-1.5">${ssrInterpolate(unref(t)("extra.refundMainHeading"))}</h2><p class="text-rose-900/90 dark:text-rose-200/90 whitespace-pre-line">${ssrInterpolate(refundHighlightText.value)}</p></div><div class="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><p class="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">${ssrInterpolate(unref(t)("extra.rescheduleEmailLabel"))}</p><a${ssrRenderAttr("href", `mailto:${officialEmail.value}?subject=Booking%20Reschedule%20Request`)} class="text-base font-extrabold text-teal-800 dark:text-teal-200 hover:underline">${ssrInterpolate(officialEmail.value)}</a></div><a${ssrRenderAttr("href", `mailto:${officialEmail.value}?subject=Booking%20Reschedule%20Request`)} class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors shrink-0">${ssrInterpolate(unref(t)("extra.sendRescheduleEmail"))}</a></div><!--[-->`);
			ssrRenderList$2(refundSections.value, (sec, idx) => {
				_push(`<section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">${ssrInterpolate(sec.title)}</h2><!--[-->`);
				ssrRenderList$2(splitParagraphs(sec.content), (para, pIdx) => {
					_push(`<p class="whitespace-pre-line">${ssrInterpolate(para)}</p>`);
				});
				_push(`<!--]--></section>`);
			});
			_push(`<!--]--></div></main>`);
			_push(ssrRenderComponent(_component_FooterSection, { company: companyInfo.value }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/refund-policy.vue
var _sfc_setup = refund_policy_vue_vue_type_script_setup_true_lang_default.setup;
refund_policy_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/refund-policy.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var refund_policy_default = refund_policy_vue_vue_type_script_setup_true_lang_default;

export { refund_policy_default as default };
//# sourceMappingURL=refund-policy-CzXizAei.mjs.map
