import { a as useLanguage, u as useWisataApi } from '../virtual/entry.mjs';
import { N as NuxtLink } from './nuxt-link-BYNV77Uu.mjs';
import { u as useTheme, s as ssrRenderList$2 } from './useTheme-BywZ4bBU.mjs';
import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderComponent } from 'vue/server-renderer';

// \0virtual:public?%2Flogo-trip.png
var _virtual_public__2Flogo_trip_default = publicAssetsURL("/logo-trip.png");
// app/components/Navbar.vue?vue&type=script&setup=true&lang.ts
var Navbar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Navbar",
	__ssrInlineRender: true,
	props: {
		companyName: {},
		logoUrl: {},
		company: {}
	},
	emits: ["open-check-booking"],
	setup(__props) {
		const props = __props;
		const { locale, t, cmsText } = useLanguage();
		const { isDark} = useTheme();
		const { getImageUrl} = useWisataApi();
		const company = ref(null);
		const isScrolled = ref(false);
		const mobileOpen = ref(false);
		const activeCompany = computed(() => {
			return props.company || company.value || {};
		});
		const displayBrandName = computed(() => {
			return activeCompany.value?.brandName || props.companyName || t("nav.brand");
		});
		const displayTagline = computed(() => {
			return cmsText(activeCompany.value, "tagline", "taglineEn", "nav.subtitle");
		});
		const logoError = ref(false);
		const darkLogoFailed = ref(false);
		watch(() => [
			props.logoUrl,
			activeCompany.value?.logoUrl,
			activeCompany.value?.logoDarkUrl
		], () => {
			logoError.value = false;
			darkLogoFailed.value = false;
		});
		const logoSrc = computed(() => {
			const c = activeCompany.value;
			const fallbackProp = props.logoUrl;
			if (isDark.value && c?.logoDarkUrl && c.logoDarkUrl !== "/logo-wisata-white.svg" && !darkLogoFailed.value) return getImageUrl(c.logoDarkUrl);
			const main = c?.logoUrl || fallbackProp;
			if (main && !logoError.value) return getImageUrl(main);
			return "";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<header${ssrRenderAttrs(mergeProps({ class: ["sticky top-0 z-40 transition-all duration-200 border-b", [isScrolled.value ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-slate-200 dark:border-slate-800" : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-transparent"]] }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-20"><a href="/#hero" class="flex items-center gap-3 group">`);
			if (logoSrc.value) _push(`<div class="h-11 max-w-[160px] flex items-center justify-center shrink-0"><img${ssrRenderAttr("src", logoSrc.value)}${ssrRenderAttr("alt", displayBrandName.value)} class="max-h-11 max-w-full object-contain rounded-xl shadow-sm"></div>`);
			else _push(`<div class="h-11 max-w-[160px] flex items-center justify-center shrink-0"><img${ssrRenderAttr("src", _virtual_public__2Flogo_trip_default)}${ssrRenderAttr("alt", displayBrandName.value)} class="max-h-11 max-w-full object-contain rounded-xl shadow-sm"></div>`);
			_push(`<div><span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 dark:from-teal-400 dark:via-cyan-300 dark:to-blue-400 bg-clip-text text-transparent">${ssrInterpolate(displayBrandName.value)}</span><span class="block text-xs font-semibold text-slate-500 dark:text-slate-400 -mt-1 tracking-wider uppercase">${ssrInterpolate(displayTagline.value)}</span></div></a><nav class="hidden md:flex items-center gap-1 lg:gap-2"><a href="/#hero" class="px-3 py-2 text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">${ssrInterpolate(unref(t)("nav.home"))}</a><a href="/#tours" class="px-3 py-2 text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">${ssrInterpolate(unref(t)("nav.tours"))}</a><a href="/#categories" class="px-3 py-2 text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">${ssrInterpolate(unref(t)("nav.categories"))}</a><a href="/#promos" class="px-3 py-2 text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">${ssrInterpolate(unref(t)("nav.promo"))}</a><a href="/#testimonials" class="px-3 py-2 text-sm font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">${ssrInterpolate(unref(t)("nav.testimonials"))}</a></nav><div class="hidden md:flex items-center gap-3"><div class="relative"><button type="button" class="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-all shadow-sm"${ssrRenderAttr("title", unref(locale) === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia")}><span class="text-base">${ssrInterpolate(unref(locale) === "id" ? "🇮🇩" : "🇬🇧")}</span><span class="tracking-wide">${ssrInterpolate(unref(locale) === "id" ? "ID" : "EN")}</span><svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg></button></div><button type="button" class="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-all"${ssrRenderAttr("title", unref(isDark) ? unref(t)("nav.light") : unref(t)("nav.dark"))}>`);
			if (unref(isDark)) _push(`<svg class="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`);
			else _push(`<svg class="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`);
			_push(`</button><button type="button" class="flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900 transition-all shadow-sm"><span>📋</span><span>${ssrInterpolate(unref(locale) === "id" ? "Riwayat Transaksi" : "My Bookings")}</span></button><a href="#tours" class="px-5 py-2 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 shadow-md shadow-teal-500/25 hover:shadow-lg hover:shadow-teal-500/35 transition-all">${ssrInterpolate(unref(t)("nav.bookNow"))}</a></div><div class="flex items-center gap-2 md:hidden"><button type="button" class="p-2 rounded-lg text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800">`);
			if (unref(isDark)) _push(`<svg class="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`);
			else _push(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`);
			_push(`</button><button type="button" class="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">`);
			if (!mobileOpen.value) _push(`<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>`);
			else _push(`<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`);
			_push(`</button></div></div></div><div class="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-5 space-y-3" style="${ssrRenderStyle(mobileOpen.value ? null : { display: "none" })}"><div class="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800"><span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">${ssrInterpolate(unref(t)("nav.language"))}</span><button type="button" class="flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"><span>${ssrInterpolate(unref(locale) === "id" ? "🇮🇩 Bahasa Indonesia" : "🇬🇧 English")}</span></button></div><nav class="flex flex-col space-y-2"><a href="#hero" class="px-3 py-2 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">${ssrInterpolate(unref(t)("nav.home"))}</a><a href="#tours" class="px-3 py-2 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">${ssrInterpolate(unref(t)("nav.tours"))}</a><a href="#categories" class="px-3 py-2 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">${ssrInterpolate(unref(t)("nav.categories"))}</a><a href="#promos" class="px-3 py-2 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">${ssrInterpolate(unref(t)("nav.promo"))}</a><a href="#testimonials" class="px-3 py-2 rounded-lg font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">${ssrInterpolate(unref(t)("nav.testimonials"))}</a></nav><div class="pt-2 flex flex-col gap-2"><button type="button" class="w-full py-2.5 px-4 text-center font-bold text-xs sm:text-sm rounded-xl text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center gap-2"><span>📋</span><span>${ssrInterpolate(unref(locale) === "id" ? "Riwayat Transaksi & Cek Tiket" : "My Bookings & Tickets")}</span></button><a href="#tours" class="w-full py-2.5 px-4 text-center font-bold text-white rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500">${ssrInterpolate(unref(t)("nav.bookNow"))}</a></div></div></header>`);
		};
	}
});
// app/components/Navbar.vue
var _sfc_setup$1 = Navbar_vue_vue_type_script_setup_true_lang_default.setup;
Navbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Navbar.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Navbar_default = Object.assign(Navbar_vue_vue_type_script_setup_true_lang_default, { __name: "Navbar" });
// app/components/FooterSection.vue?vue&type=script&setup=true&lang.ts
var FooterSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FooterSection",
	__ssrInlineRender: true,
	props: { company: {} },
	setup(__props) {
		const props = __props;
		const { t, locale, cmsText } = useLanguage();
		const { getImageUrl} = useWisataApi();
		const masterDestinationNames = ref([]);
		const destinationsLoaded = ref(false);
		const popularDestinationsList = computed(() => {
			const custom = locale.value === "en" ? props.company?.popularDestinationsEn || props.company?.popularDestinations : props.company?.popularDestinations;
			if (typeof custom === "string" && custom.trim()) {
				const items = custom.split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean);
				if (items.length > 0) return items;
			}
			if (masterDestinationNames.value.length > 0) return masterDestinationNames.value;
			return [];
		});
		const footerLogoError = ref(false);
		const footerDarkFailed = ref(false);
		watch(() => [props.company?.logoUrl, props.company?.logoDarkUrl], () => {
			footerLogoError.value = false;
			footerDarkFailed.value = false;
		});
		const footerLogo = computed(() => {
			const c = props.company;
			if (!c || footerLogoError.value) return "";
			if (c.logoDarkUrl && c.logoDarkUrl !== "/logo-wisata-white.svg" && !footerDarkFailed.value) return getImageUrl(c.logoDarkUrl);
			if (c.logoUrl) return getImageUrl(c.logoUrl);
			return "";
		});
		const cleanPhone = (val) => {
			if (!val) return "6281234567890";
			return val.replace(/\D/g, "");
		};
		const hasSocialMedia = computed(() => {
			const c = props.company;
			return !!(c?.facebookUrl || c?.instagramUrl || c?.youtubeUrl || c?.tiktokUrl);
		});
		const fullAddress = computed(() => {
			const c = props.company;
			if (!c?.address) return t("footer.address");
			const parts = [c.address];
			if (c.city && !c.address.toLowerCase().includes(c.city.toLowerCase())) parts.push(c.city);
			if (c.province && !c.address.toLowerCase().includes(c.province.toLowerCase())) parts.push(c.province);
			return parts.join(", ");
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-12" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800"><div class="lg:col-span-2 space-y-4"><div class="flex items-center gap-3">`);
			if (footerLogo.value) _push(`<div class="h-10 max-w-[140px] flex items-center justify-center shrink-0"><img${ssrRenderAttr("src", footerLogo.value)}${ssrRenderAttr("alt", __props.company?.brandName || unref(t)("nav.brand"))} class="max-h-10 max-w-full object-contain rounded-xl"></div>`);
			else _push(`<div class="h-10 max-w-[140px] flex items-center justify-center shrink-0"><img${ssrRenderAttr("src", _virtual_public__2Flogo_trip_default)}${ssrRenderAttr("alt", __props.company?.brandName || unref(t)("nav.brand"))} class="max-h-10 max-w-full object-contain rounded-xl"></div>`);
			_push(`<div><span class="text-xl font-extrabold tracking-tight text-white">${ssrInterpolate(__props.company?.brandName || unref(t)("nav.brand"))}</span><span class="block text-xs font-semibold text-teal-400 uppercase tracking-wider -mt-1">${ssrInterpolate(unref(cmsText)(__props.company, "tagline", "taglineEn", "nav.subtitle"))}</span></div></div><p class="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">${ssrInterpolate(unref(cmsText)(__props.company, "description", "descriptionEn", "footer.desc"))}</p><div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-teal-300"><span>🛡️</span><span>${ssrInterpolate(unref(locale) === "en" ? "Official & Guaranteed Reservation" : "Reservasi Resmi & Bergaransi")}</span></div>`);
			if (hasSocialMedia.value) {
				_push(`<div class="flex items-center gap-2.5 pt-2">`);
				if (__props.company?.facebookUrl) _push(`<a${ssrRenderAttr("href", __props.company.facebookUrl)} target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all duration-200 shadow-sm hover:scale-105" title="Facebook Resmi"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg></a>`);
				else _push(`<!---->`);
				if (__props.company?.instagramUrl) _push(`<a${ssrRenderAttr("href", __props.company.instagramUrl)} target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent transition-all duration-200 shadow-sm hover:scale-105" title="Instagram Resmi"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg></a>`);
				else _push(`<!---->`);
				if (__props.company?.youtubeUrl) _push(`<a${ssrRenderAttr("href", __props.company.youtubeUrl)} target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#FF0000] hover:border-[#FF0000] transition-all duration-200 shadow-sm hover:scale-105" title="YouTube Resmi"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg></a>`);
				else _push(`<!---->`);
				if (__props.company?.tiktokUrl) _push(`<a${ssrRenderAttr("href", __props.company.tiktokUrl)} target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-black hover:border-black transition-all duration-200 shadow-sm hover:scale-105" title="TikTok Resmi"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"></path></svg></a>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div><div><h4 class="text-xs font-bold text-white uppercase tracking-wider mb-4">${ssrInterpolate(unref(t)("footer.quickLinks"))}</h4><ul class="space-y-2.5 text-xs sm:text-sm"><li><a href="/#hero" class="hover:text-teal-400 transition-colors">${ssrInterpolate(unref(t)("nav.home"))}</a></li><li><a href="/#tours" class="hover:text-teal-400 transition-colors">${ssrInterpolate(unref(t)("nav.tours"))}</a></li><li><a href="/#categories" class="hover:text-teal-400 transition-colors">${ssrInterpolate(unref(t)("nav.categories"))}</a></li><li><a href="/#promos" class="hover:text-teal-400 transition-colors">${ssrInterpolate(unref(t)("nav.promo"))}</a></li><li><a href="/#testimonials" class="hover:text-teal-400 transition-colors">${ssrInterpolate(unref(t)("nav.testimonials"))}</a></li><li>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/syarat-ketentuan",
				class: "hover:text-teal-400 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("footer.terms"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("footer.terms")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li><li>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/refund-policy",
				class: "hover:text-teal-400 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("footer.refundPolicy"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("footer.refundPolicy")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li><li>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/faq",
				class: "hover:text-teal-400 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("footer.faq"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("footer.faq")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</li></ul></div><div><h4 class="text-xs font-bold text-white uppercase tracking-wider mb-4">${ssrInterpolate(unref(t)("footer.destinations"))}</h4><ul class="space-y-2.5 text-xs sm:text-sm">`);
			if (popularDestinationsList.value.length > 0) {
				_push(`<!--[-->`);
				ssrRenderList$2(popularDestinationsList.value, (destName, idx) => {
					_push(`<li><a href="#tours" class="hover:text-teal-400 transition-colors">${ssrInterpolate(destName)}</a></li>`);
				});
				_push(`<!--]-->`);
			} else if (!destinationsLoaded.value) {
				_push(`<!--[-->`);
				ssrRenderList$2(4, (i) => {
					_push(`<li class="h-3.5 w-36 bg-slate-800 rounded animate-pulse"></li>`);
				});
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</ul></div><div><h4 class="text-xs font-bold text-white uppercase tracking-wider mb-4">${ssrInterpolate(unref(t)("footer.contactTitle"))}</h4><ul class="space-y-2.5 text-xs sm:text-sm"><li class="leading-relaxed"> 📍 ${ssrInterpolate(fullAddress.value)}</li><li><a${ssrRenderAttr("href", `https://wa.me/${cleanPhone(__props.company?.whatsapp || __props.company?.phone)}`)} target="_blank" rel="noopener noreferrer" class="hover:text-teal-400 transition-colors inline-flex items-center gap-1.5"><span>📞</span><span>${ssrInterpolate(__props.company?.whatsapp || __props.company?.phone || unref(t)("footer.phone"))}</span></a></li><li><a${ssrRenderAttr("href", `mailto:${__props.company?.email || "info@tripnusapenidaexplore.my.id"}`)} class="hover:text-teal-400 transition-colors inline-flex items-center gap-1.5"><span>✉️</span><span>${ssrInterpolate(__props.company?.email || unref(t)("footer.email"))}</span></a></li><li class="text-teal-400 font-semibold"> 🕒 ${ssrInterpolate(unref(cmsText)(__props.company, "operatingHours", "operatingHoursEn", "footer.operatingHoursDefault"))}</li></ul></div></div><div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"><div class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left"><span>${ssrInterpolate(unref(cmsText)(__props.company, "footerText", "footerTextEn") || `© ${(/* @__PURE__ */ new Date()).getFullYear()} ${__props.company?.companyName || __props.company?.brandName || "Trip Nusa Penida Explore"}. ${unref(t)("footer.copyright")}`)}</span><div class="flex items-center gap-3 text-slate-400">`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/syarat-ketentuan",
				class: "hover:text-teal-400 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("footer.terms"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("footer.terms")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<span>•</span>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/refund-policy",
				class: "hover:text-teal-400 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("footer.refundPolicy"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("footer.refundPolicy")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<span>•</span>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/faq",
				class: "hover:text-teal-400 transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t)("footer.faq"))}`);
					else return [createTextVNode(toDisplayString(unref(t)("footer.faq")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="flex flex-wrap items-center gap-2.5"><div class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700/80 shadow-sm hover:border-teal-500/50 transition-colors"><span class="text-[11px] font-medium text-slate-400">${ssrInterpolate(unref(locale) === "en" ? "Powered by" : "Didukung oleh")}</span><span class="px-2 py-0.5 rounded bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-black text-[11px] tracking-tight shadow-xs">iPaymu</span><span class="text-xs font-bold text-slate-200"> iPaymu Payment Gateway </span></div><span class="px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-bold text-rose-400 border border-slate-700">QRIS</span><span class="px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-bold text-teal-400 border border-slate-700">VA Bank</span><span class="px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-bold text-sky-400 border border-slate-700">E-Wallet</span></div></div></div></footer>`);
		};
	}
});
// app/components/FooterSection.vue
var _sfc_setup = FooterSection_vue_vue_type_script_setup_true_lang_default.setup;
FooterSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FooterSection.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var FooterSection_default = Object.assign(FooterSection_vue_vue_type_script_setup_true_lang_default, { __name: "FooterSection" });

export { FooterSection_default as F, Navbar_default as N, _virtual_public__2Flogo_trip_default as _ };
//# sourceMappingURL=FooterSection-CYkWtcSV.mjs.map
