import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const DonationButton = ({ className = '', variant = 'default', children }) => {
  const { toast } = useToast();

  const handleDonation = () => {
    toast({
      title: "🚧 Razorpay Integration Coming Soon!",
      description: "We're setting up secure payment processing. For now, please contact us directly to donate.",
      duration: 5000,
    });
  };

  return (
    <Button 
      onClick={handleDonation} 
      className={className}
      variant={variant}
    >
      <Heart className="w-5 h-5 mr-2" />
      {children || 'Donate Now'}
    </Button>
  );
};

export default DonationButton;