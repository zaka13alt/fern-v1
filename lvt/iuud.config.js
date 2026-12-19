const __cfgBase = self.location.pathname.replace(/yowqhf\.js$/, '')

self.__uv$config = {
	prefix: __cfgBase + 'eq/',
	encodeUrl: Ultraviolet.codec.xor.encode,
	decodeUrl: Ultraviolet.codec.xor.decode,
	handler: __cfgBase + 'lvt/iuud.handler.js',
	client: __cfgBase + 'lvt/iuud.client.js',
	bundle: __cfgBase + 'lvt/iuud.bundle.js',
	config: __cfgBase + 'lvt/iuud.config.js',
	sw: __cfgBase + 'lvt/iuud.sw.js'
}
