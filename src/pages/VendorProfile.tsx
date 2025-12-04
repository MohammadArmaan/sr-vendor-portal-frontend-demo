import { useState } from "react";
import { useParams } from "react-router-dom";
import { VendorNavbar } from "@/components/VendorNavbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Upload, Save, X } from "lucide-react";
import { toast } from "sonner";

const VendorProfile = () => {
  const { uniqueId } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Capture Moments Studio",
    occupation: "Photography",
    phone: "+91 98765 43210",
    address: "123 Photography Lane, Mumbai, Maharashtra 400001",
    email: "contact@capturemoments.com",
    description: "Professional photography services with over 10 years of experience. Specializing in weddings, corporate events, and portrait photography.",
    profileImage: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400",
    businessPhotos: [
      "https://images.unsplash.com/photo-1712068534065-f56c36e21759?w=400",
      "https://plus.unsplash.com/premium_photo-1674235768629-ad5011d65812?w=400",
      "https://images.unsplash.com/photo-1625038032515-308ab14d10b9?w=400",
      "https://plus.unsplash.com/premium_photo-1663076211121-36754a46de8d?w=400",
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400",
    ],
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated! Changes pending admin approval.");
  };

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, profileImage: reader.result as string });
        toast.success("Profile photo updated!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBusinessPhotosAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({
          ...prev,
          businessPhotos: [...prev.businessPhotos, reader.result as string],
        }));
      };
      reader.readAsDataURL(file);
    });
    toast.success(`${files.length} photo(s) added!`);
  };

  const handleBusinessPhotoRemove = (index: number) => {
    setProfile({
      ...profile,
      businessPhotos: profile.businessPhotos.filter((_, i) => i !== index),
    });
    toast.success("Photo removed");
  };

  return (
    <div className="min-h-screen bg-gradient-muted">
      <VendorNavbar />
      
      <main className="pt-28 px-4 md:px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Vendor Profile</h1>
            <p className="text-muted-foreground">Manage your business information</p>
          </div>

          <Card className="border-border rounded-2xl shadow-lg mb-6">
            <CardContent className="p-8">
              {/* Profile Picture */}
              <div className="flex flex-col items-center mb-8">
                <Avatar className="w-40 h-40 mb-4">
                  <AvatarImage src={profile.profileImage} />
                  <AvatarFallback>VP</AvatarFallback>
                </Avatar>
                <label htmlFor="profile-image-input">
                  <Button type="button" variant="outline" className="rounded-pill" onClick={() => document.getElementById('profile-image-input')?.click()}>
                    <Upload className="h-4 w-4 mr-2" />
                    Change Photo
                  </Button>
                  <input
                    id="profile-image-input"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImageChange}
                  />
                </label>
              </div>

              {/* Profile Form */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Business Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      disabled={!isEditing}
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="occupation">Occupation</Label>
                    <Input
                      id="occupation"
                      value={profile.occupation}
                      onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                      disabled={!isEditing}
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      disabled={!isEditing}
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      disabled={!isEditing}
                      className="rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    disabled={!isEditing}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Business Description</Label>
                  <Textarea
                    id="description"
                    value={profile.description}
                    onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                    disabled={!isEditing}
                    className="rounded-xl min-h-[120px]"
                  />
                </div>

                {isEditing && (
                  <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
                    <p className="text-sm text-accent-foreground">
                      ⓘ All changes require admin approval before they appear publicly
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  {!isEditing ? (
                    <Button
                      onClick={() => setIsEditing(true)}
                      className="rounded-pill bg-gradient-primary"
                    >
                      Edit Profile
                    </Button>
                  ) : (
                    <>
                      <Button
                        onClick={handleSave}
                        className="rounded-pill bg-gradient-primary"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button
                        onClick={() => setIsEditing(false)}
                        variant="outline"
                        className="rounded-pill"
                      >
                        Cancel
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Business Photos Gallery */}
          <Card className="border-border rounded-2xl shadow-lg">
            <CardContent className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-foreground">Business Photos</h2>
                <label htmlFor="business-photos-input">
                  <Button type="button" variant="outline" className="rounded-pill" onClick={() => document.getElementById('business-photos-input')?.click()}>
                    <Upload className="h-4 w-4 mr-2" />
                    Add Photos
                  </Button>
                  <input
                    id="business-photos-input"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleBusinessPhotosAdd}
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {profile.businessPhotos.map((photo, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-muted group">
                    <img
                      src={photo}
                      alt={`Gallery ${i + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <button
                      onClick={() => handleBusinessPhotoRemove(i)}
                      className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default VendorProfile;
