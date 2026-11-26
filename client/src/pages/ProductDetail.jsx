import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Check,
  Star,
  ChevronRight,
  Share2,
  Sparkles,
  Plus,
  Minus
} from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description'); // 'description', 'specs', 'reviews'

  // Review Form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      try {
        const data = await api.getProductById(id);
        if (data.success) {
          setProduct(data.product);
          setRelated(data.related || []);
          setSelectedImage(0);
          setQuantity(1);
        }
      } catch (err) {
        console.error('Failed to load product details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse space-y-8">
        <div className="h-6 bg-slate-200 rounded w-1/4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="aspect-square bg-slate-200 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded w-3/4" />
            <div className="h-6 bg-slate-200 rounded w-1/3" />
            <div className="h-24 bg-slate-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-xs text-slate-500">The product you are looking for may have been retired or moved.</p>
        <Link to="/shop" className="inline-block px-5 py-2.5 bg-sky-600 text-white text-xs font-bold rounded-xl">
          Return to Shop
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'];

  const hasDiscount = product.compare_price && product.compare_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await api.addReview(product.id, {
        rating: reviewRating,
        comment: reviewComment.trim()
      });
      if (res.success) {
        setProduct(prev => ({
          ...prev,
          rating: res.newStats.rating,
          reviews_count: res.newStats.reviews_count,
          reviews: [res.review, ...(prev.reviews || [])]
        }));
        setReviewComment('');
        alert('Review submitted successfully!');
      }
    } catch (err) {
      alert(err.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-slate-800">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-slate-800">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        {product.category_name && (
          <>
            <Link to={`/shop?category=${product.category_slug}`} className="hover:text-slate-800">
              {product.category_name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
          </>
        )}
        <span className="text-slate-800 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left: Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {hasDiscount && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    selectedImage === idx
                      ? 'border-sky-600 ring-2 ring-sky-500/20'
                      : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Purchase Form */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span className="uppercase font-bold tracking-wider text-sky-600">
                {product.brand_name || 'Brand Partner'}
              </span>
              <span className="font-semibold text-slate-400">SKU: NEX-{product.id}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Rating Stars */}
            <div className="flex items-center gap-3 mt-3">
              <RatingStars rating={product.rating || 4.5} size="md" />
              <span className="text-xs font-bold text-slate-800">{product.rating}</span>
              <span className="text-xs text-slate-400">({product.reviews_count || 0} customer reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-baseline gap-4">
            <span className="text-3xl font-black text-slate-900">
              ₹{Number(product.price).toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-base text-slate-400 line-through">
                ₹{Number(product.compare_price).toFixed(2)}
              </span>
            )}
            {hasDiscount && (
              <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                Save ₹{(product.compare_price - product.price).toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Stock Indicator */}
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            <span className={product.stock > 0 ? 'text-slate-800' : 'text-rose-600'}>
              {product.stock > 10
                ? 'In Stock & Ready to Ship'
                : product.stock > 0
                ? `Low Stock: Only ${product.stock} items remaining!`
                : 'Currently Out of Stock'}
            </span>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-slate-200 rounded-2xl bg-white p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock <= 0}
                className="flex-1 py-3.5 px-6 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all disabled:opacity-40 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Add To Shopping Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-2xl border transition-colors ${
                  isFavorited
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-rose-600'
                }`}
                title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-rose-600' : ''}`} />
              </button>
            </div>
          </div>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200 text-center">
            <div className="p-3 bg-slate-50 rounded-2xl space-y-1">
              <Truck className="w-5 h-5 text-sky-600 mx-auto" />
              <p className="text-[11px] font-bold text-slate-800">Free Express</p>
              <p className="text-[10px] text-slate-400">Over ₹8,400</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl space-y-1">
              <RotateCcw className="w-5 h-5 text-amber-600 mx-auto" />
              <p className="text-[11px] font-bold text-slate-800">30-Day Returns</p>
              <p className="text-[10px] text-slate-400">Full refund</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl space-y-1">
              <ShieldCheck className="w-5 h-5 text-emerald-600 mx-auto" />
              <p className="text-[11px] font-bold text-slate-800">1-Year Warranty</p>
              <p className="text-[10px] text-slate-400">Included</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description / Technical Specs / Reviews */}
      <section className="pt-10 border-t border-slate-200">
        <div className="flex border-b border-slate-200 gap-8">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-3 text-sm font-bold transition-colors relative ${
              activeTab === 'description' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Product Overview
            {activeTab === 'description' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-sm font-bold transition-colors relative ${
              activeTab === 'specs' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Specifications
            {activeTab === 'specs' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-sm font-bold transition-colors relative ${
              activeTab === 'reviews' ? 'text-sky-600' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Customer Reviews ({product.reviews?.length || 0})
            {activeTab === 'reviews' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600 rounded-full" />
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div className="pt-6">
          {activeTab === 'description' && (
            <div className="max-w-3xl space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>{product.description}</p>
              <p>
                Every unit is engineered with high-grade manufacturing standards, backed by official warranty certificates and dedicated 24/7 technical customer support.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-100">
                  {Object.entries(product.specifications || {}).map(([key, val]) => (
                    <tr key={key} className="hover:bg-slate-50/50">
                      <td className="px-5 py-3 font-bold text-slate-800 w-1/3 bg-slate-50/60">{key}</td>
                      <td className="px-5 py-3 text-slate-600">{val}</td>
                    </tr>
                  ))}
                  {Object.keys(product.specifications || {}).length === 0 && (
                    <tr>
                      <td className="p-5 text-slate-400">No specifications listed.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Existing Reviews */}
              <div className="lg:col-span-2 space-y-4">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((r, i) => (
                    <div key={i} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{r.user_name}</span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(r.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <RatingStars rating={r.rating} size="sm" />
                      <p className="text-xs text-slate-600 leading-relaxed">{r.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 italic">No reviews yet. Be the first to review this product!</p>
                )}
              </div>

              {/* Submit Review Box */}
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-3xl space-y-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Leave a Review</h4>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Your Rating</label>
                    <RatingStars
                      rating={reviewRating}
                      interactive={true}
                      onRatingChange={(newVal) => setReviewRating(newVal)}
                      size="md"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Your Feedback</label>
                    <textarea
                      required
                      rows={3}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share your thoughts on performance, quality, and design..."
                      className="w-full p-3 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="w-full py-2.5 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl transition-colors disabled:opacity-50"
                  >
                    {submittingReview ? 'Submitting...' : 'Post Review'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pt-12 border-t border-slate-200 space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
