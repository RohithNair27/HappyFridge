export async function fetchProductByBarcode(barcode) {
  const response = await fetch(
    `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`,
  );
  const data = await response.json();

  console.log('[foodApi] product_name:', data.product?.product_name);

  if (!data.product) throw new Error('Product not found');
  
  return {
    name: data.product.product_name ?? '',
    imageUrl: data.product.image_url ?? '',
    brand: data.product.brands ?? '',
    category: data.product.categories_tags?.[0]?.replace(/^[a-z]+:/, '') ?? '',
  };
}
