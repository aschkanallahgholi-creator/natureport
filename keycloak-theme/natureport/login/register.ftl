<#import "template.ftl" as layout>
<@layout.registrationLayout displayInfo=true; section>
    <#if section = "title">
        NaturePort – Sign up
    <#elseif section = "header">
        <#-- Leer lassen -->
    <#elseif section = "form">

        <div class="np-auth-page">
            <div class="np-auth-container">
            
                <!-- LINKE SPALTE (FORM) -->
                <div class="np-auth-left">
                    
                    <!-- Top Bar mit Logo -->
                    <div class="np-logo-wrapper" style="margin-bottom: 40px;">
                        <svg width="150" height="32" viewBox="0 0 230 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M23.51 43.48C20.42 43.1 17.65 42.31 15.19 41.12C12.74 39.93 10.65 38.38 8.94 36.46C7.22 34.54 5.9 32.31 4.98 29.77C4.06 27.23 3.59 24.42 3.56 21.33C7.21 21.67 10.29 22.3 12.8 23.23C15.3 24.16 17.35 25.5 18.92 27.24C20.49 28.98 21.64 31.18 22.35 33.82C23.06 36.47 23.45 39.69 23.51 43.48ZM23.5 25.96C22.73 24.79 21.66 23.65 20.31 22.54C18.95 21.43 17.41 20.45 15.68 19.61C15.88 18.27 16.22 16.87 16.69 15.41C17.17 13.96 17.74 12.51 18.42 11.08C19.09 9.65 19.86 8.26 20.73 6.92C21.59 5.57 22.51 4.33 23.49 3.2C24.47 4.35 25.4 5.59 26.26 6.93C27.13 8.28 27.9 9.66 28.58 11.09C29.26 12.52 29.83 13.97 30.31 15.42C30.78 16.87 31.12 18.27 31.32 19.61C29.61 20.42 28.08 21.38 26.73 22.48C25.38 23.58 24.31 24.74 23.5 25.96ZM27.89 42.56C27.8 40.09 27.6 37.85 27.29 35.84C26.99 33.84 26.54 31.98 25.93 30.25C27.51 27.58 29.7 25.43 32.5 23.82C35.29 22.21 38.94 21.38 43.43 21.33C43.39 26.56 41.99 31.05 39.24 34.78C36.49 38.52 32.7 41.11 27.89 42.56Z" fill="#59FF85"/>
                            <path d="M54.27 36V12.63H58.23L69.07 29.1V12.63H73.03V36H69.07L58.23 19.53V36H54.27ZM82.47 36.49C81.2 36.49 80.13 36.25 79.25 35.77C78.38 35.29 77.71 34.64 77.26 33.84C76.81 33.04 76.59 32.16 76.59 31.2C76.59 30.35 76.73 29.6 77.01 28.93C77.29 28.24 77.73 27.66 78.31 27.17C78.9 26.68 79.65 26.27 80.58 25.96C81.29 25.73 82.11 25.52 83.05 25.34C84 25.16 85.03 24.99 86.13 24.84C87.25 24.67 88.41 24.5 89.62 24.32L88.23 25.11C88.24 23.9 87.97 23.01 87.41 22.43C86.86 21.86 85.93 21.57 84.62 21.57C83.83 21.57 83.07 21.76 82.34 22.13C81.6 22.49 81.09 23.13 80.79 24.03L77.22 22.91C77.66 21.42 78.48 20.23 79.69 19.34C80.91 18.44 82.56 17.99 84.62 17.99C86.18 17.99 87.55 18.24 88.73 18.75C89.92 19.26 90.8 20.09 91.37 21.25C91.69 21.87 91.88 22.5 91.94 23.15C92.01 23.79 92.04 24.48 92.04 25.24V36H88.62V32.2L89.18 32.82C88.39 34.09 87.47 35.02 86.41 35.61C85.36 36.19 84.05 36.49 82.47 36.49ZM83.24 33.37C84.13 33.37 84.89 33.21 85.52 32.9C86.14 32.59 86.64 32.2 87.01 31.75C87.39 31.29 87.64 30.87 87.77 30.47C87.98 29.97 88.09 29.4 88.11 28.76C88.14 28.11 88.16 27.59 88.16 27.19L89.36 27.55C88.18 27.73 87.17 27.89 86.33 28.03C85.48 28.17 84.76 28.31 84.15 28.44C83.55 28.56 83.01 28.69 82.55 28.84C82.09 29.01 81.71 29.2 81.39 29.41C81.08 29.63 80.84 29.88 80.66 30.16C80.5 30.44 80.42 30.77 80.42 31.15C80.42 31.58 80.53 31.97 80.75 32.3C80.96 32.62 81.28 32.88 81.69 33.08C82.11 33.27 82.63 33.37 83.24 33.37ZM106.54 36C105.38 36.22 104.24 36.31 103.13 36.28C102.02 36.25 101.03 36.05 100.16 35.68C99.28 35.29 98.62 34.67 98.16 33.84C97.76 33.08 97.55 32.31 97.53 31.52C97.51 30.73 97.5 29.84 97.5 28.84V13.61H101.39V28.62C101.39 29.32 101.4 29.94 101.41 30.47C101.43 31 101.54 31.43 101.75 31.76C102.14 32.41 102.76 32.78 103.61 32.85C104.47 32.93 105.44 32.88 106.54 32.72V36ZM94.32 21.54V18.48H106.54V21.54H94.32ZM116.88 36.5C115.58 36.5 114.51 36.29 113.66 35.85C112.82 35.42 112.15 34.87 111.65 34.2C111.15 33.53 110.78 32.81 110.55 32.06C110.31 31.3 110.15 30.59 110.08 29.92C110.01 29.23 109.98 28.68 109.98 28.26V18.48H113.94V26.91C113.94 27.45 113.98 28.07 114.05 28.75C114.13 29.42 114.3 30.07 114.57 30.69C114.85 31.31 115.26 31.82 115.8 32.22C116.36 32.62 117.1 32.82 118.03 32.82C118.52 32.82 119.02 32.74 119.5 32.58C119.99 32.41 120.43 32.14 120.82 31.75C121.22 31.35 121.54 30.8 121.78 30.11C122.01 29.42 122.13 28.54 122.13 27.48L124.45 28.47C124.45 29.96 124.16 31.32 123.58 32.53C123 33.74 122.15 34.71 121.03 35.43C119.9 36.15 118.52 36.5 116.88 36.5ZM122.6 36V30.56H122.13V18.48H126.06V36H122.6ZM130.62 36V18.48H134.07V22.74L133.65 22.19C133.87 21.61 134.16 21.08 134.51 20.6C134.88 20.11 135.32 19.71 135.83 19.4C136.26 19.11 136.74 18.88 137.25 18.72C137.78 18.55 138.33 18.44 138.88 18.41C139.43 18.37 139.96 18.39 140.48 18.48V22.13C139.96 21.98 139.36 21.93 138.68 21.98C138.01 22.03 137.41 22.22 136.87 22.55C136.32 22.84 135.88 23.21 135.53 23.67C135.2 24.12 134.95 24.64 134.79 25.23C134.63 25.8 134.54 26.42 134.54 27.09V36H130.62ZM151.23 36.49C149.46 36.49 147.9 36.1 146.56 35.33C145.22 34.57 144.17 33.5 143.41 32.14C142.66 30.78 142.29 29.21 142.29 27.43C142.29 25.52 142.66 23.86 143.39 22.45C144.13 21.03 145.15 19.94 146.46 19.16C147.77 18.38 149.28 17.99 151 17.99C152.82 17.99 154.36 18.42 155.63 19.27C156.9 20.11 157.85 21.31 158.47 22.86C159.08 24.4 159.32 26.23 159.16 28.33H155.29V26.9C155.28 24.99 154.94 23.6 154.28 22.73C153.62 21.85 152.58 21.41 151.17 21.41C149.56 21.41 148.37 21.91 147.6 22.91C146.82 23.89 146.43 25.33 146.43 27.24C146.43 29.01 146.82 30.39 147.6 31.36C148.37 32.33 149.51 32.82 151 32.82C151.97 32.82 152.79 32.61 153.49 32.19C154.19 31.75 154.73 31.13 155.11 30.32L158.97 31.49C158.3 33.07 157.26 34.3 155.85 35.17C154.46 36.05 152.92 36.49 151.23 36.49ZM145.19 28.33V25.37H157.25V28.33H145.19ZM162.79 36V12.63H172.44C172.67 12.63 172.96 12.65 173.32 12.67C173.67 12.68 174 12.71 174.31 12.76C175.66 12.97 176.77 13.42 177.65 14.11C178.54 14.8 179.19 15.68 179.61 16.74C180.04 17.79 180.26 18.96 180.26 20.24C180.26 21.52 180.04 22.69 179.61 23.75C179.18 24.8 178.52 25.67 177.63 26.36C176.76 27.05 175.65 27.5 174.31 27.71C174 27.75 173.67 27.78 173.3 27.81C172.94 27.83 172.66 27.84 172.44 27.84H166.7V36H162.79ZM166.7 24.19H172.28C172.49 24.19 172.74 24.18 173.01 24.15C173.28 24.13 173.53 24.09 173.75 24.03C174.4 23.86 174.91 23.58 175.28 23.17C175.66 22.75 175.92 22.29 176.07 21.77C176.24 21.25 176.32 20.74 176.32 20.24C176.32 19.75 176.24 19.24 176.07 18.72C175.92 18.19 175.66 17.72 175.28 17.31C174.91 16.9 174.4 16.61 173.75 16.45C173.53 16.38 173.28 16.34 173.01 16.33C172.74 16.31 172.49 16.3 172.28 16.3H166.7V24.19ZM190.97 36.49C189.21 36.49 187.68 36.09 186.37 35.3C185.07 34.51 184.05 33.43 183.32 32.04C182.61 30.65 182.25 29.04 182.25 27.24C182.25 25.4 182.62 23.79 183.36 22.4C184.09 21.02 185.11 19.94 186.42 19.16C187.73 18.38 189.25 17.99 190.97 17.99C192.73 17.99 194.27 18.38 195.57 19.17C196.88 19.96 197.9 21.06 198.63 22.45C199.35 23.84 199.71 25.43 199.71 27.24C199.71 29.06 199.34 30.66 198.61 32.06C197.88 33.44 196.87 34.53 195.56 35.32C194.25 36.1 192.72 36.49 190.97 36.49ZM190.97 32.82C192.52 32.82 193.68 32.3 194.44 31.26C195.2 30.22 195.57 28.88 195.57 27.24C195.57 25.54 195.19 24.19 194.42 23.18C193.65 22.16 192.5 21.66 190.97 21.66C189.92 21.66 189.05 21.89 188.37 22.37C187.7 22.84 187.2 23.49 186.88 24.33C186.55 25.17 186.39 26.13 186.39 27.24C186.39 28.94 186.77 30.29 187.54 31.31C188.32 32.32 189.46 32.82 190.97 32.82ZM203.29 36V18.48H206.74V22.74L206.32 22.19C206.54 21.61 206.83 21.08 207.18 20.6C207.55 20.11 207.99 19.71 208.5 19.4C208.93 19.11 209.41 18.88 209.92 18.72C210.45 18.55 211 18.44 211.55 18.41C212.1 18.37 212.63 18.39 213.15 18.48V22.13C212.63 21.98 212.03 21.93 211.35 21.98C210.68 22.03 210.08 22.22 209.53 22.55C208.99 22.84 208.55 23.21 208.2 23.67C207.87 24.12 207.62 24.64 207.46 25.23C207.3 25.8 207.21 26.42 207.21 27.09V36H203.29ZM226.52 36C225.36 36.22 224.23 36.31 223.11 36.28C222.01 36.25 221.02 36.05 220.14 35.68C219.27 35.29 218.6 34.67 218.15 33.84C217.75 33.08 217.54 32.31 217.52 31.52C217.49 30.73 217.48 29.84 217.48 28.84V13.61H221.38V28.62C221.38 29.32 221.38 29.94 221.39 30.47C221.42 31 221.53 31.43 221.73 31.76C222.12 32.41 222.75 32.78 223.6 32.85C224.45 32.93 225.43 32.88 226.52 32.72V36ZM214.3 21.54V18.48H226.52V21.54H214.3Z" fill="white"/>
                        </svg>
                    </div>

                    <div class="np-auth-heading">
                        <h1 class="np-auth-signup-title">Sign up</h1>
                        <p class="np-auth-subtitle">Create Your Account.</p>
                    </div>

                    <!-- Global Error -->
                    <#if messagesPerField.existsError('global')>
                        <div class="np-error-msg" style="background:rgba(255,0,0,0.1); border:1px solid #ff4d4f; padding:10px; border-radius:12px; margin-bottom:20px;">
                            ${kcSanitize(messagesPerField.get('global'))?no_esc}
                        </div>
                    </#if>

                    <form id="kc-register-form" action="${url.registrationAction}" method="post" class="np-auth-form">
                        
                        <!-- First Name (Ergänzt) -->
                        <div class="np-input-group">
                            <div class="np-input-label-pill-wrapper">
                                <span class="np-input-label-pill">First Name</span>
                            </div>
                            <input class="np-input <#if messagesPerField.existsError('firstName')>np-input-error</#if>"
                                   type="text" id="firstName" name="firstName" 
                                   value="${(register.formData.firstName!'')}" />
                            <#if messagesPerField.existsError('firstName')>
                                <span class="np-error-msg">${kcSanitize(messagesPerField.get('firstName'))?no_esc}</span>
                            </#if>
                        </div>

                        <!-- Last Name (Ergänzt) -->
                        <div class="np-input-group">
                            <div class="np-input-label-pill-wrapper">
                                <span class="np-input-label-pill">Last Name</span>
                            </div>
                            <input class="np-input <#if messagesPerField.existsError('lastName')>np-input-error</#if>"
                                   type="text" id="lastName" name="lastName" 
                                   value="${(register.formData.lastName!'')}" />
                            <#if messagesPerField.existsError('lastName')>
                                <span class="np-error-msg">${kcSanitize(messagesPerField.get('lastName'))?no_esc}</span>
                            </#if>
                        </div>

                        <!-- Email -->
                        <div class="np-input-group">
                            <div class="np-input-label-pill-wrapper">
                                <span class="np-input-label-pill">Email</span>
                            </div>
                            <input class="np-input <#if messagesPerField.existsError('email')>np-input-error</#if>"
                                   type="email" id="email" name="email" 
                                   value="${(register.formData.email!'')}" 
                                   autocomplete="email" required />
                            <#if messagesPerField.existsError('email')>
                                <span class="np-error-msg">${kcSanitize(messagesPerField.get('email'))?no_esc}</span>
                            </#if>
                        </div>

                        <!-- Password -->
                        <div class="np-input-group">
                            <div class="np-input-label-pill-wrapper">
                                <span class="np-input-label-pill np-input-label-pill--highlight">Password</span>
                            </div>
                            <input class="np-input <#if messagesPerField.existsError('password')>np-input-error</#if>"
                                   type="password" id="password" name="password" 
                                   autocomplete="new-password" required />
                            <#if messagesPerField.existsError('password')>
                                <span class="np-error-msg">${kcSanitize(messagesPerField.get('password'))?no_esc}</span>
                            </#if>
                        </div>

                        <!-- Confirm Password -->
                        <div class="np-input-group">
                            <div class="np-input-label-pill-wrapper">
                                <span class="np-input-label-pill">Confirm Password</span>
                            </div>
                            <input class="np-input <#if messagesPerField.existsError('password-confirm')>np-input-error</#if>"
                                   type="password" id="password-confirm" name="password-confirm" 
                                   autocomplete="new-password" required />
                            <#if messagesPerField.existsError('password-confirm')>
                                <span class="np-error-msg">${kcSanitize(messagesPerField.get('password-confirm'))?no_esc}</span>
                            </#if>
                        </div>

                        <!-- Submit -->
                        <button type="submit" class="np-primary-button">Sign up</button>

                        <!-- Footer -->
                        <div class="np-auth-footer-text">
                            Already Have An Account? <a href="${url.loginUrl}" class="np-link">Go To Login</a>
                        </div>
                    </form>
                </div>

                <!-- RECHTES PANEL -->
                <div class="np-auth-right">
                    <!-- Bild Pfad angepasst an deine Struktur -->
                    <div class="np-image-bg" style="background-image: url('${url.resourcesPath}/img/deer.jpg');"></div>
                    <div class="np-image-overlay"></div>
                    
                    <div class="np-image-content">
                        <div class="np-quote-icon">“</div>
                        <div class="np-image-title">Connect with Nature.</div>
                        <div class="np-image-text">
                            Be the voice for those who cannot speak. Join our marketplace to protect ecosystem services and shape a sustainable future.
                        </div>
                    </div>
                </div>

            </div>
        </div>

    </#if>
</@layout.registrationLayout>