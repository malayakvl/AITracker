export const loadGoogleMapsScript = (apiKey: string) => {
  return new Promise<void>((resolve, reject) => {
    if (window.google) {
      resolve();
      return;
    }

    const existingScript = document.getElementById("google-maps-script");

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&language=en&loading=async`;
      script.id = "google-maps-script";
      script.async = true;
      script.defer = true;

      script.onload = () => resolve();
      script.onerror = () => reject("Google Maps failed to load.");

      document.body.appendChild(script);
    } else {
      resolve();
    }
  });
};
