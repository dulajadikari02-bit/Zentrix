import { lazy } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "@/components/layout/Layout";
import { HomePage } from "@/pages/HomePage";

// Everything except the landing page is code-split.
const DocsPage = lazy(() => import("@/pages/DocsPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));
const RiskDisclaimerPage = lazy(() => import("@/pages/legal/RiskDisclaimerPage"));
const TermsPage = lazy(() => import("@/pages/legal/TermsPage"));
const PrivacyPage = lazy(() => import("@/pages/legal/PrivacyPage"));
const RefundPolicyPage = lazy(() => import("@/pages/legal/RefundPolicyPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="docs" element={<DocsPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="legal/risk-disclaimer" element={<RiskDisclaimerPage />} />
        <Route path="legal/terms" element={<TermsPage />} />
        <Route path="legal/privacy" element={<PrivacyPage />} />
        <Route path="legal/refund-policy" element={<RefundPolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
