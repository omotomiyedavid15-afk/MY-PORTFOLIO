import { Layout } from '@/components/Layout';
import { ProductsSection } from '@/components/sections/ProductsSection';

export default function Products() {
  return (
    <Layout>
      <ProductsSection autoVisible />
    </Layout>
  );
}
