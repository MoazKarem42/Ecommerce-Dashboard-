class LocaleService {
  setLocaleResolver(resolver) {
    this.resolver = resolver;
  }

  getLocale() {
    return this.resolver?.get?.() || 'en';
  }
}

export default new LocaleService();
