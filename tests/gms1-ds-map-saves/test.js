// The GML behind data.win: stack-unwinding's GMS 1.2 data.win with this object patched in. The
// expected lines are what a real GMS 1.4 Windows runner prints, except "html5": that runner rejects
// a file carrying another runner's prefix, and Butterscotch loads it on purpose.
const L = (expr) => `show_debug_message(${expr});`;
export default function activate(api) {
  api.resource.create({
    kind: "object",
    name: "ds_saves_test",
    events: {
      create: `m = ds_map_create(); ds_map_add(m, "death", 7); ds_map_add(m, "room", "r/1"); ds_map_add(m, "y", 304.25);
        ${L('"json " + json_encode(m)')}
        ${L('"write " + ds_map_write(m)')}
        r = ds_map_create(); ds_map_read(r, ds_map_write(m));
        ${L('"read " + string(ds_map_find_value(r, "death")) + " " + ds_map_find_value(r, "room") + " " + string(ds_map_find_value(r, "y"))')}
        ${L('"md5 " + md5_string_unicode("abc") + " " + md5_string_unicode(chr(233))')}
        ds_map_secure_save(m, "secure_test"); s = ds_map_secure_load("secure_test");
        ${L('"secure " + string(ds_map_find_value(s, "death")) + " " + ds_map_find_value(s, "room")')}
        f = file_text_open_read("secure_test"); t = file_text_read_string(f); file_text_close(f);
        ${L('"prefix " + string_copy(t, 1, 80)')}
        f = file_text_open_write("secure_html5"); file_text_write_string(f, "6496af6d018f7edd220d024fc6ca533a8eaf848b" + base64_encode("{ " + chr(34) + "death" + chr(34) + ": 3.000000 }")); file_text_close(f);
        h = ds_map_secure_load("secure_html5");
        ${L('"html5 " + string(ds_map_find_value(h, "death"))')}
        ds_map_secure_save(h, "secure_html5"); f = file_text_open_read("secure_html5"); t = file_text_read_string(f); file_text_close(f);
        ${L('"html5 prefix " + string_copy(t, 1, 80)')}`,
    },
  });
}
