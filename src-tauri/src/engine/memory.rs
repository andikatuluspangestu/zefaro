//! The computer's memory, and what "save memory" means for Zefaro.
//!
//! On a computer with little RAM (3 or 4 GB), Zefaro's own window is the biggest single cost: its
//! WebView2 uses about 400 MB. Save memory closes that window when Zefaro goes to the tray (the
//! services keep running in the backend), and caps the databases' buffers. It is on by default only
//! on a computer with less than [`LOW_RAM_BYTES`].

/// Less than this much RAM turns save memory on, unless the user chose. A "4 GB" laptop reports about
/// 3.5 to 3.9 GiB; a "6 GB" one about 5.9, so 5 GiB falls between them.
pub const LOW_RAM_BYTES: u64 = 5 * 1024 * 1024 * 1024;

/// The most memory a database's buffer (InnoDB's buffer pool, PostgreSQL's shared buffers) is given
/// while save memory is on. A larger value the user set is lowered to this for as long as it is on.
pub const LOW_RAM_BUFFER_MB: u32 = 64;

/// Physical memory, in bytes: (total, available).
#[cfg(windows)]
pub fn physical() -> Option<(u64, u64)> {
    use windows_sys::Win32::System::SystemInformation::{GlobalMemoryStatusEx, MEMORYSTATUSEX};
    // SAFETY: a zeroed struct with its length field set, as GlobalMemoryStatusEx requires.
    let mut status: MEMORYSTATUSEX = unsafe { std::mem::zeroed() };
    status.dwLength = std::mem::size_of::<MEMORYSTATUSEX>() as u32;
    // SAFETY: the pointer is to a live, correctly sized struct.
    let ok = unsafe { GlobalMemoryStatusEx(&mut status) };
    (ok != 0).then_some((status.ullTotalPhys, status.ullAvailPhys))
}

#[cfg(not(windows))]
pub fn physical() -> Option<(u64, u64)> {
    None
}

/// True when `total` bytes of RAM is little enough to turn save memory on by itself.
pub fn is_low(total: u64) -> bool {
    total < LOW_RAM_BYTES
}

/// True on this computer. When the size can't be read, false: nothing changes by surprise.
pub fn is_low_ram() -> bool {
    physical().is_some_and(|(total, _)| is_low(total))
}

#[cfg(test)]
mod tests {
    use super::*;

    const GIB: u64 = 1024 * 1024 * 1024;

    #[test]
    fn three_and_four_gb_computers_are_low_and_six_gb_is_not() {
        assert!(is_low(2 * GIB + GIB / 2));
        assert!(is_low(3 * GIB + GIB / 2), "a 4 GB laptop with integrated graphics reports about 3.5 GiB");
        assert!(is_low(4 * GIB - 1));
        assert!(!is_low(5 * GIB + GIB / 2), "a 6 GB laptop");
        assert!(!is_low(8 * GIB));
    }

    #[test]
    fn this_computer_reports_its_memory() {
        // On Windows the call works; elsewhere there is nothing to read.
        #[cfg(windows)]
        {
            let (total, available) = physical().expect("GlobalMemoryStatusEx");
            assert!(total > GIB && available <= total);
        }
    }
}
