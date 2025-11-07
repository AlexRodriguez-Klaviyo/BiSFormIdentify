<script>
window.addEventListener('load', function () {
    setTimeout(() => {
      const notifyMe = document.querySelector('.klaviyo-bis-trigger');
      if (!notifyMe) {
        return;
      }
      notifyMe.addEventListener('click', function () {
        setTimeout(() => {
          const iframe = document.querySelector('#klaviyo-bis-iframe');
  
          if (!iframe) {
            return;
          }
  
          if (iframe.contentDocument?.readyState === 'complete') {
            attachFormListener(iframe);
          } else {
            iframe.addEventListener('load', function () {
              attachFormListener(iframe);
            });
          }
        }, 1000); // delay to allow modal to load
      });
    }, 1000); // delay to ensure notifyMe is ready
  });
  
  function attachFormListener(iframe) {
    try {
      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
      const form = iframeDoc.querySelector('form');
  
      if (!form) {
        return;
      }
  
      form.addEventListener('submit', async function () {
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput?.value;
        
  
        if (email) {
          try {
            klaviyo.identify({ "email": email });
          } catch (err) {
            console.log(`identify error ${err}`);
          }
  
        }
      });
    } catch (error) {
      console.log(`Error wtih form listener: ${error}`);
    }
  }
</script>
