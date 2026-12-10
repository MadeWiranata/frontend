import { N as Navbar_default, F as FooterSection_default } from './FooterSection-CzlPIFf6.mjs';
import { N as NuxtLink } from './nuxt-link-BZR9fs_n.mjs';
import { u as useWisataApi, a as useHead } from '../virtual/entry.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { useRouter } from 'vue-router';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import './useTheme-DEHf1uIX.mjs';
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

// app/pages/syarat-ketentuan.vue?vue&type=script&setup=true&lang.ts
var syarat_ketentuan_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "syarat-ketentuan",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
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
		useHead(() => ({
			title: `Syarat & Ketentuan - ${brandName.value}`,
			meta: [{
				name: "description",
				content: `Syarat dan ketentuan pemesanan paket wisata Nusa Penida dan tiket fast boat di ${brandName.value}.`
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
			_push(`<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 ml-3"><span>📜 Ketentuan Layanan</span></div><h1 class="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white"> Syarat &amp; Ketentuan </h1><p class="mt-2 text-sm text-slate-600 dark:text-slate-400"> Berlaku untuk seluruh pemesanan paket wisata dan tiket fast boat melalui ${ssrInterpolate(brandName.value)}. </p></div><div class="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300"><section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">1. Ketentuan Umum Pemesanan</h2><p> Dengan melakukan pemesanan paket tour atau layanan perjalanan di <strong>${ssrInterpolate(brandName.value)}</strong>, pelanggan dianggap telah membaca, memahami, dan menyetujui seluruh Syarat &amp; Ketentuan serta `);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/refund-policy",
				class: "text-teal-600 dark:text-teal-400 font-semibold hover:underline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Kebijakan Pengembalian Dana (Refund Policy)`);
					else return [createTextVNode("Kebijakan Pengembalian Dana (Refund Policy)")];
				}),
				_: 1
			}, _parent));
			_push(` yang berlaku. </p><ul class="list-disc pl-5 space-y-1.5"><li>Pelanggan wajib mengisi data pemesan dengan benar (nama lengkap sesuai identitas, nomor WhatsApp aktif, dan alamat email yang valid).</li><li>E-tiket dan kode booking resmi akan dikirimkan setelah pembayaran terverifikasi oleh sistem.</li><li>Harga paket wisata yang tertera sudah termasuk fasilitas sesuai rincian pada halaman masing-masing paket.</li></ul></section><section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">2. Pembayaran &amp; Konfirmasi</h2><ul class="list-disc pl-5 space-y-1.5"><li>Pembayaran dilakukan secara online melalui metode pembayaran resmi yang tersedia di sistem checkout.</li><li>Pemesanan dianggap sah dan slot perjalanan dikunci setelah pembayaran berstatus <strong>Lunas / Terbayar</strong>.</li><li>Batas waktu pembayaran mengikuti timer tagihan yang tertera pada halaman pembayaran. Tagihan yang melewati batas waktu akan otomatis kedaluwarsa.</li></ul></section><section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">3. Kebijakan Pengembalian Dana &amp; Perubahan Jadwal</h2><div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200"><p class="font-semibold mb-1">Penting:</p><p> Seluruh paket wisata yang sudah dibeli dan dibayar <strong>tidak dapat dilakukan pengembalian dana (No Refund)</strong>. Namun, pelanggan tetap dapat mengajukan <strong>perubahan tanggal keberangkatan (Reschedule)</strong> dengan melakukan konfirmasi melalui email ke <a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="font-bold underline">${ssrInterpolate(officialEmail.value)}</a>. </p></div><p class="pt-1"> Informasi lengkap mengenai tata cara perubahan tanggal dapat dilihat di halaman `);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/refund-policy",
				class: "text-teal-600 dark:text-teal-400 font-semibold hover:underline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Refund Policy`);
					else return [createTextVNode("Refund Policy")];
				}),
				_: 1
			}, _parent));
			_push(`. </p></section><section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">4. Jadwal Keberangkatan &amp; Kedatangan</h2><ul class="list-disc pl-5 space-y-1.5"><li>Peserta diharapkan tiba di titik kumpul (Dermaga Sanur / lokasi yang ditentukan) minimal <strong>30–45 menit sebelum waktu keberangkatan</strong> untuk proses check-in tiket fast boat.</li><li>Keterlambatan peserta yang menyebabkan tertinggalnya jadwal keberangkatan menjadi tanggung jawab peserta.</li><li>Pelanggan wajib membawa kartu identitas (KTP/Paspor) dan menunjukkan kode booking kepada petugas di lapangan.</li></ul></section><section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">5. Kondisi Cuaca &amp; Keadaan Kahar (Force Majeure)</h2><p> Demi keselamatan seluruh peserta, ${ssrInterpolate(brandName.value)} berhak menyesuaikan rute atau jadwal keberangkatan apabila terjadi cuaca ekstrem, gelombang tinggi, penutupan pelabuhan oleh otoritas syahbandar, atau keadaan kahar lainnya. Penjadwalan ulang akibat penutupan resmi pelabuhan akan dikoordinasikan bersama pelanggan tanpa biaya tambahan. </p></section><section class="space-y-2"><h2 class="text-lg font-bold text-slate-900 dark:text-white">6. Kontak Resmi</h2><p> Untuk pertanyaan, konfirmasi perubahan tanggal, maupun bantuan perjalanan, silakan hubungi kami melalui: </p><ul class="list-disc pl-5 space-y-1"><li>Email: <a${ssrRenderAttr("href", `mailto:${officialEmail.value}`)} class="text-teal-600 dark:text-teal-400 font-semibold hover:underline">${ssrInterpolate(officialEmail.value)}</a></li><li>WhatsApp / Telepon: ${ssrInterpolate(companyInfo.value.whatsapp || companyInfo.value.phone || "+62 823-4207-8184")}</li></ul></section></div></main>`);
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
//# sourceMappingURL=syarat-ketentuan-DWUxGANy.mjs.map
