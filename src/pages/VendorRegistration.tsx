import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { RegistrationStepper } from "@/components/RegistrationStepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useRef } from "react";


const steps = [
  { number: 1, title: "Basic Info", description: "Personal details" },
  { number: 2, title: "Verification", description: "Email OTP" },
  { number: 3, title: "Description", description: "Business info" },
  { number: 4, title: "Photos", description: "Upload images" },
  { number: 5, title: "Complete", description: "All done!" },
];

const VendorRegistration = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
const [isDragging, setIsDragging] = useState(false);


  const [currentStep, setCurrentStep] = useState(() => {
    const stepFromUrl = searchParams.get("step");
    return stepFromUrl ? Math.min(parseInt(stepFromUrl, 10), 5) : 1;
  });

  useEffect(() => {
    setSearchParams({ step: currentStep.toString() }, { replace: true });
  }, [currentStep, setSearchParams]);

  const [formData, setFormData] = useState({
    fullName: "",
    occupation: "",
    phone: "",
    address: "",
    email: "",
    otp: "",
    description: "",
    photos: [] as string[],
  });

  // ---------------- IMPORTANT VALIDATION ----------------

  const validateStep = () => {
    switch (currentStep) {
      case 1:
        if (
          !formData.fullName.trim() ||
          !formData.occupation.trim() ||
          !formData.phone.trim() ||
          !formData.address.trim() ||
          !formData.email.trim()
        ) {
          toast.error("Please fill all required fields");
          return false;
        }
        return true;

      case 2:
        if (!formData.otp.trim() || formData.otp.length !== 6) {
          toast.error("Enter a valid 6-digit OTP");
          return false;
        }
        return true;

      case 3:
        if (!formData.description.trim() || formData.description.length < 20) {
          toast.error("Description must be at least 20 characters");
          return false;
        }
        return true;

      case 4:
        if (formData.photos.length === 0) {
          toast.error("You must upload at least 1 image");
          return false;
        }
        return true;

      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep()) return;

    setCurrentStep(currentStep + 1);
    toast.success("Step completed!");
  };

const handleSubmit = () => {
  if (!validateStep()) return;

  console.log("📌 Final Submitted Form:", formData); // <— LOG FULL FORM DATA

  setCurrentStep(5);
  toast.success("Registration submitted successfully!");

  setTimeout(() => {
    toast.info("Redirecting to Vendors page...");
    navigate("/vendors");
  }, 2000);
};


  // ---------------- UI ----------------

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Vendor Registration</h1>
          <p className="text-muted-foreground">Join our platform and grow your business</p>
        </div>

        <RegistrationStepper currentStep={currentStep} steps={steps} />

        <Card className="border-border shadow-lg rounded-2xl bg-card text-card-foreground">
          <CardHeader>
            <CardTitle>{steps[currentStep - 1].title}</CardTitle>
            <CardDescription>{steps[currentStep - 1].description}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* STEP 1 */}
            {currentStep === 1 && (
              <div className="space-y-4">
                {["fullName", "occupation", "phone", "address", "email"].map((field) => (
                  <div key={field}>
                    <Label htmlFor={field}>{field.replace(/^\w/, (c) => c.toUpperCase())}</Label>
                    <Input
                      id={field}
                      type={field === "email" ? "email" : "text"}
                      value={formData[field as keyof typeof formData]}
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      className="rounded-xl bg-muted text-foreground border-border"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* STEP 2 */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Enter the OTP sent to {formData.email}
                </p>

                <Label>Email OTP</Label>

                <div className="flex gap-3 justify-center">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      value={formData.otp[index] || ""}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, ""); // only digits
                        if (!value) return;

                        const newOtp = formData.otp.split("");
                        newOtp[index] = value;
                        const otpString = newOtp.join("");

                        setFormData({ ...formData, otp: otpString });

                        // Move to next box automatically
                        const next = document.getElementById(`otp-box-${index + 1}`);
                        if (next) (next as HTMLInputElement).focus();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && !formData.otp[index]) {
                          const prev = document.getElementById(`otp-box-${index - 1}`);
                          if (prev) (prev as HTMLInputElement).focus();
                        }
                      }}
                      id={`otp-box-${index}`}
                      className="
                        w-12 h-14 text-center text-xl font-semibold 
                        bg-muted border border-border rounded-xl
                        focus:ring-2 focus:ring-primary focus:border-primary
                        outline-none
                      "
                    />
                  ))}
                </div>
              </div>
            )}


            {/* STEP 3 */}
            {currentStep === 3 && (
              <div>
                <Label>Business Description</Label>
                <Textarea
                  className="rounded-xl min-h-[200px] bg-muted"
                  placeholder="Describe your services..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>
            )}

            {/* STEP 4 */}
            {currentStep === 4 && (
  <div className="space-y-4">
    
    {/* DRAG & DROP AREA */}
    <div
      className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors
        ${isDragging ? "border-primary bg-primary/10" : "border-border bg-muted"}
      `}
      onDragEnter={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setIsDragging(false);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);

        const files = Array.from(e.dataTransfer.files || []);
        if (!files.length) return;

        files.forEach((file) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            setFormData((prev) => ({
              ...prev,
              photos: [...prev.photos, reader.result as string],
            }));
          };
          reader.readAsDataURL(file);
        });

        toast.success(`${files.length} photo(s) added!`);
      }}
      onClick={() => fileInputRef.current?.click()}
    >
      <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
      <p className="font-medium">Drag & Drop your photos</p>
      <p className="text-sm text-muted-foreground mb-4">or click below to browse</p>

      {/* TRIGGER BUTTON */}
      <Button
        type="button"
        variant="outline"
        className="rounded-xl"
        onClick={() => fileInputRef.current?.click()}
      >
        Select Photos
      </Button>
    </div>

    {/* HIDDEN FILE INPUT (triggered via ref) */}
    <input
      ref={fileInputRef}
      type="file"
      accept="image/*"
      multiple
      className="hidden"
      onChange={(e) => {
        const files = Array.from(e.target.files || []);
        files.forEach((file) => {
          const reader = new FileReader();
          reader.onloadend = () =>
            setFormData((prev) => ({
              ...prev,
              photos: [...prev.photos, reader.result as string],
            }));
          reader.readAsDataURL(file);
        });
        toast.success(`${files.length} photo(s) added!`);
      }}
    />

    {/* PREVIEW GRID */}
    {formData.photos.length > 0 && (
      <div className="grid grid-cols-3 gap-4 mt-6">
        {formData.photos.map((photo, idx) => (
          <div key={idx} className="relative aspect-square rounded-xl overflow-hidden group">
            <img
              src={photo}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() =>
                setFormData({
                  ...formData,
                  photos: formData.photos.filter((_, i) => i !== idx),
                })
              }
              className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-2 opacity-0 group-hover:opacity-100"
            >
              <X />
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
)}


            {/* STEP 5 */}
            {currentStep === 5 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-12 w-12 text-success" />
                </div>
                <h3 className="text-2xl font-bold">Registration Submitted!</h3>
                <p className="text-muted-foreground mt-2">
                  You will be redirected shortly...
                </p>
              </div>
            )}

            {/* NAV BUTTONS */}
            {currentStep < 5 && (
              <div className="flex justify-between pt-6">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Back
                </Button>

                <Button
                  className="rounded-pill bg-gradient-primary"
                  onClick={currentStep === 4 ? handleSubmit : handleNext}
                >
                  {currentStep === 4 ? "Submit" : "Next"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorRegistration;



                  
