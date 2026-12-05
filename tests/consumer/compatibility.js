// Test events were signed with the public test-only secret key "01".repeat(32).
// Never use this key for a real account.
export default {
  "valid": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "minKind": {
    "kind": 0,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "0f2bf19c2a3487117fbfc91a43461e70750423ba16e951872e7c313487558ca2",
    "sig": "d128338e5d52b40dedd60f0bd4481c989330142b65abf3c753fe00b79fa3f084272795fed1ca97119ae536e3f0aedbab1af5bf2ff7f2cac72690825afd8997f4"
  },
  "maxKind": {
    "kind": 65535,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "e1bcf18d38fec7824f111c0c513eba6cb8db5a65e2b2fe388dee0ea3eb09992f",
    "sig": "b05e7aba89125a375f17d23f0e38c460127c37573d9a3e112280233400240922ba5f31d3fdc71fad2a9c2c58ae1107c5e06abbaea5c77a32d8d639e678fe026c"
  },
  "wrappedKind": {
    "kind": 65536,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "0f2bf19c2a3487117fbfc91a43461e70750423ba16e951872e7c313487558ca2",
    "sig": "a68293c219f6921e5a734d642049c87ef2145c84f05972f48e1e5208f94130ea86472560668bbd909908778e2480eee6d8eb5ae03f250d509e1a42fc59557ac5"
  },
  "minTime": {
    "kind": 1,
    "created_at": 0,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "9e6937ddc519e70f21f0347f6f21bd0592212316c79b9d4b4b1d69eea9a7418a",
    "sig": "b6e9cf34c342a58b92104751aa8e20de411c2ebb3b949a0fab427edcabb0d3c95a2837e12aadd293ac7e60e6c15749a1ef23a1e8e2d2482ad17625f5e1751cc2"
  },
  "maxSafeTime": {
    "kind": 1,
    "created_at": 9007199254740991,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "e0dc1abe9cb553fbe2d46005e6e8c3513adc38d670aa9465cadecfa5f59cb5c2",
    "sig": "15863750fc906d39dc728063d4b4a9f603a85fdbc3398f9bfe3455c91274de2703b073e74e7660faae493e4307e1d16e19ee7a44281e6fc258abac4f972a6afc"
  },
  "unsafeTime": {
    "kind": 1,
    "created_at": 9007199254740992,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "85e7c19d161f144668cf1a4297a00601dc40a794ea08c2c11bc6d294b8c4e53c",
    "sig": "dc610127e2558e512342d2becc808d187eb99468a693b6e4e8ae4785ba2b51bdc6e71e0dbe08c637add654c28780176016cfcb946799d7555eeb9c3f36ca00ab"
  },
  "changedId": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "0000000000000000000000000000000000000000000000000000000000000000",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "changedSig": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
  },
  "invalidPoint": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    "id": "d6d5008bde40c9f738290ab96799be6ac8d3114009b1ef13cf6e72f3403999b7",
    "sig": "3ec13093496a7d461b52b4429324a831987c2cf860ef5685e547eca586f24e618e8c8aee23d3e0056b1add3036926941f3814a92147cb162e721aa9e743fce9e"
  },
  "wrongContentType": {
    "kind": 1,
    "created_at": 1,
    "content": 9,
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "a4058d72ef22b65f653fe54454df654aa9c1f01f7528925927835a8e40c69b74",
    "sig": "a99a6891ef8a4680d1aabcefe9df4da2e45d0302fc0a2166b4c8e331a0d946461ccdc7e60012a7102661c30aa90996494da09aa11d81e6228c008f958ac9c90a"
  },
  "wrongKindType": {
    "kind": "1",
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "bfc366f4e8fc1baf23ecd6d92bc1a7af3561156f11ac861426c9a34df0817776",
    "sig": "89c76a276907a81798f53805d2d991fa83b3a75c3215a1e090afa6e791a8a4f0d3bd645c736f1cdd703a8c3e0c1816d757ab9a1976aea63da74a0161fcebcc9c"
  },
  "largeKind": {
    "kind": 65536,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "4d76b20660c8578f5fe28cb15186571810a4289d99f9599daf4040105c6ffc4c",
    "sig": "874a8623e02cd4b3ecd81c80a1abfbaa0b83d92cab905a608bde017a1589606c65f92c26d523207ecbb6a6147cc8acb2f8ddb133ce55bb29bac064541dd253fa"
  },
  "negativeKind": {
    "kind": -1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "b290f83804edce60297eadbf356149a1c802d1f9031c4056cb3323fd98ba517b",
    "sig": "179d22b67fc67100c2c86cc4d67cec823e564f3c870c50281186d7fa41c4c0aa3cb477595f62c089ddc9ef7ee3dde0cb4ee1a9e24a21dd97031582f0e40a5822"
  },
  "fractionalKind": {
    "kind": 1.5,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "2ae3197a6c49ef9ab7c256185568f703b4ccd6b0433bb292af47c9c3d54c4cc7",
    "sig": "738736b285f5d0f25759984aa79188562da194103647a03374aa7ceba178620241820b219fd03980c2edbf334a8a749ea9e101fff805e2f4366ae66b31e5565a"
  },
  "negativeTime": {
    "kind": 1,
    "created_at": -1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "19e3b7dfd0bc04ab799c30ff8623cb9fb30b587c043a31d03919f8b192dde2eb",
    "sig": "2e129c3db7ba5a92af3a6774e0597c50d5f5412b8e8b979383d7a7a53b5301f12042dc20c0c197df156e218c79959b79aa918adf0a7ef279bf010cdeb9af4765"
  },
  "fractionalTime": {
    "kind": 1,
    "created_at": 1.5,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "cf8d985a18eeccc2aa7b2afe570078ba41f705f4d044f286b55c713fa2d07b17",
    "sig": "dd2ccfabda41fd1d2b8cbcc092680076a69d6fb22d40b9a950466b232c2bdb0e007b5db5a0118f5337e49ea66343a5a8e844a911956e4d1578a9963306283033"
  },
  "emptyTag": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [
      []
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "6a09664d6e53d9b47565fa5cb04316f9a79f25c68ce3a60a04dd51efea511edc",
    "sig": "5927be34352d3d873038542873553606d62976b016a375fc5ed9ca5506849be45c33731d33ccef74b1bf224209d89166a1a4431d2a97c8ab7774aa85e6012eb0"
  },
  "numberTagItem": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [
      [
        "t",
        7
      ]
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "7a13031cefd8096156af192489eacdadcc95759be9d808426cde0ccf5f085c43",
    "sig": "0fbed7ae15c0ceb2c7ce2bb8c0333a53f2a1f525fe753fa220605c6cb1dd9419a943ecacae6f537a933f56cec62aa63f98c55909d6bcbfd21103006733c29d75"
  },
  "unicode": {
    "kind": 1,
    "created_at": 1,
    "content": "日本語🙂\"\\\n ",
    "tags": [
      [
        "t",
        "引用\"\\"
      ]
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "bc1a659b6479b1362443494dfbfafbe87745db3e248ffec5b5e2d05b0a885f84",
    "sig": "c88cc2290e2b1683d4b3ededa133f45217f448fae90743a0c720d83b4ae20879c78a42e4ed096649349f441fc395fae6c56e3af77c9febbc8fd2ce71cd4fca25"
  },
  "surrogatePair": {
    "kind": 1,
    "created_at": 1,
    "content": "🙂",
    "tags": [
      [
        "t",
        "🙂"
      ]
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "065499a76b66fdffd9c061d9ce6ed7cf0cb4746c72bfee9fef1c093fee522cef",
    "sig": "c72765b6589c9e3607ca1c0eb3bc8d02b74e16a9e7c9e539bbeef60ec6174eef2cc5809b104ed2959d2c2127be24a944aee7fbb8655f3816178137b0ac16283c"
  },
  "replacementCharacter": {
    "kind": 1,
    "created_at": 1,
    "content": "�",
    "tags": [
      [
        "t",
        "�"
      ]
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "9ae4d9df0b248f31cd05bdd00552f3fce6cb2ba35df8d608ce7f0490c907c87b",
    "sig": "92786f32eb84d27734ff4f7e372d4117b8facf1dd4828415ab014dd30a0e68a7f1162e727e46f7935f66da43f7ec61d302092b3f8e9da4aafe918a5bbb8319af"
  },
  "contentLoneHigh": {
    "kind": 1,
    "created_at": 1,
    "content": "\ud800",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "cc9add21c5374eb3875800f9a92a708b23d8950d1da599e532e0b3d145d70405",
    "sig": "6342f8358e10393d1a054795b607cc9d69fe3d1ca027dae7cc1f0d62d70cc2e1adca2635d505f26da39137135652725ae5b7618416ff0631d6b3ac24aeaa713e"
  },
  "tagLoneHigh": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [
      [
        "t",
        "\ud800"
      ]
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "dc3ceb0da7c17180b56ed7d18fd0b7e266ef6a33bbb46a1e95a71aa9010776ec",
    "sig": "61dc9b27a7340a97297eb001d0625e6e00c2e2640f25d256ac30f2df28b509c89fe2c7f4774cfe734c0aa7db9b09d2a69c03ae7fea6fd2013dcab7a410b33ee3"
  },
  "contentLoneLow": {
    "kind": 1,
    "created_at": 1,
    "content": "\udc00",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "cc9add21c5374eb3875800f9a92a708b23d8950d1da599e532e0b3d145d70405",
    "sig": "6342f8358e10393d1a054795b607cc9d69fe3d1ca027dae7cc1f0d62d70cc2e1adca2635d505f26da39137135652725ae5b7618416ff0631d6b3ac24aeaa713e"
  },
  "tagLoneLow": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [
      [
        "t",
        "\udc00"
      ]
    ],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "dc3ceb0da7c17180b56ed7d18fd0b7e266ef6a33bbb46a1e95a71aa9010776ec",
    "sig": "61dc9b27a7340a97297eb001d0625e6e00c2e2640f25d256ac30f2df28b509c89fe2c7f4774cfe734c0aa7db9b09d2a69c03ae7fea6fd2013dcab7a410b33ee3"
  },
  "missing_id": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "missing_pubkey": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "missing_created_at": {
    "kind": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "missing_kind": {
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "missing_tags": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "missing_content": {
    "kind": 1,
    "created_at": 1,
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "missing_sig": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3"
  },
  "pubkeyNonHex": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "gb84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "pubkeyShort": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "idNonHex": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "gb8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "idShort": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "53469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "sigNonHex": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "g3469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  },
  "sigShort": {
    "kind": 1,
    "created_at": 1,
    "content": "",
    "tags": [],
    "pubkey": "1b84c5567b126440995d3ed5aaba0565d71e1834604819ff9c17f5e9d5dd078f",
    "id": "3b8d6e0b6921b2662b5a6ef56d74f3668db1f0946949f9ea64bf2efe6c46ade3",
    "sig": "469c9d5618084a55dc8180e3f9128c5b80dc9d93152011f523588c2b389c4d61544724ccc14f2abe305a7dc8cd2e73d733370bc34d0c546a29ff4fba11027f"
  }
};
