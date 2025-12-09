import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/currency';

const Checkout = () => {
  const { items, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  const tax = totalPrice * 0.18; // 18% GST

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container flex h-16 items-center px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-semibold tracking-tight text-foreground">
              Maison
            </span>
          </Link>
        </div>
      </header>

      <main className="container px-4 py-8 md:px-6 md:py-12">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Shop
          </Link>
        </Button>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Checkout Form */}
          <div className="animate-slide-up">
            <h1 className="font-display text-3xl font-semibold text-foreground mb-8">
              Checkout
            </h1>
            <CheckoutForm />
          </div>

          {/* Order Summary */}
          <div className="lg:pl-8 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-24 rounded-xl border border-border bg-card p-6 shadow-soft">
              <h2 className="font-display text-xl font-medium text-foreground mb-6">
                Order Summary
              </h2>

              {items.length === 0 ? (
                <p className="text-muted-foreground">Your cart is empty.</p>
              ) : (
                <>
                  <div className="space-y-4 max-h-[300px] overflow-auto">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 py-3 border-b border-border last:border-0"
                      >
                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm text-foreground line-clamp-1">
                            {item.product.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium text-sm">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3 border-t border-border pt-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-emerald-600">Free</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">GST (18%)</span>
                      <span>{formatPrice(tax)}</span>
                    </div>
                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <span className="font-display text-lg font-medium">
                        Total
                      </span>
                      <span className="font-display text-lg font-semibold">
                        {formatPrice(totalPrice + tax)}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
